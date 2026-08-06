import type { Request, Response } from "express";
import { z } from "zod";
import ExternalUserModel from "../../../models/externaluser.model.js";
import PanitiaUserModel from "../../../models/panitiauser.model.js";
import {
  createSnapTransaction,
  formatMidtransTimestamp,
} from "../../midtrans/midtrans.client.js";
import {
  ActiveTicketOrderError,
  applyLazyLocalExpiry,
  cancelTicketOrderAtProvider,
  createPendingTicketOrder,
  findOpenTicketOrders,
  findTicketOrderById,
  findTicketOrdersByExternalUserId,
  markOrderAwaitingPayment,
  markOrderFailed,
  resyncTicketOrder,
  resyncTicketOrderSummary,
  toTicketOrderResponse,
} from "./order.repo.js";
import type { TicketOrderListResponse } from "./order.types.js";

const idParamSchema = z.object({
  id: z.uuid("Ticket order ID must be a valid UUID."),
});

const createOrderSchema = z.object({
  quantity: z.number().int("Quantity must be an integer."),
  referralCode: z
    .preprocess((value) => {
      if (typeof value !== "string") return value;
      const normalized = value.trim().toLowerCase();
      return normalized || undefined;
    }, z.string().optional())
    .optional(),
});

const listOrdersQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

const bulkResyncQuerySchema = z.object({
  olderThanMinutes: z
    .preprocess((value) => {
      if (value === undefined) return undefined;
      return Number(value);
    }, z.number().int().positive().optional())
    .optional(),
  ticketOrderId: z
    .preprocess(
      (value) => {
        if (value === undefined) return undefined;
        if (Array.isArray(value)) return value;
        return String(value)
          .split(",")
          .map((id) => id.trim())
          .filter(Boolean);
      },
      z.array(z.uuid("Ticket order ID must be a valid UUID.")).optional(),
    )
    .optional(),
});

const getValidationMessage = (error: z.ZodError): string =>
  error.issues[0]?.message ?? "Invalid request.";

const readPositiveIntegerEnv = (name: string): number => {
  const value = Number(process.env[name]);
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`${name} must be a positive integer.`);
  }
  return value;
};

const getTicketOrderConfig = () => ({
  unitPriceIdr: readPositiveIntegerEnv("TICKET_EXTERNAL_PRICE_IDR"),
  maxQuantity: readPositiveIntegerEnv("TICKET_EXTERNAL_MAX_QUANTITY"),
  expiryMinutes: readPositiveIntegerEnv("PAYMENT_EXPIRY_MINUTES"),
});

type TicketOrderConfig = ReturnType<typeof getTicketOrderConfig>;

class InvalidReferralCodeError extends Error {
  constructor() {
    super(
      "Referral code was not found. Please check the code or leave it blank.",
    );
    this.name = "InvalidReferralCodeError";
  }
}

const assertAuthenticatedUser = (
  req: Request,
): NonNullable<Request["user"]> => {
  if (!req.user) {
    throw new Error("Authenticated user is required.");
  }
  return req.user;
};

const validateReferralCode = async (
  referralCode?: string,
): Promise<string | null> => {
  if (!referralCode) return null;

  const panitia = await PanitiaUserModel.findOne({ where: { referralCode } });
  if (!panitia) {
    throw new InvalidReferralCodeError();
  }

  return panitia.referralCode;
};

const createSnapBackedTicketOrder = async (
  externalUserId: string,
  buyer: ExternalUserModel,
  quantity: number,
  config: TicketOrderConfig,
  referralCode: string | null,
) => {
  let orderIdForFailure: string | null = null;

  try {
    const expiresAt = new Date(Date.now() + config.expiryMinutes * 60 * 1000);
    const order = await createPendingTicketOrder({
      externalUserId,
      quantity,
      unitPriceIdr: config.unitPriceIdr,
      expiresAt,
      referralCode,
    });
    orderIdForFailure = order.id;

    const snapTransaction = await createSnapTransaction({
      transaction_details: {
        order_id: order.midtransOrderId,
        gross_amount: order.grossAmountIdr,
      },
      customer_details: {
        first_name: buyer.name,
        email: buyer.email,
        phone: buyer.whatsapp,
      },
      item_details: [
        {
          id: "MAXIMA-EXTERNAL-TICKET",
          price: order.unitPriceIdr,
          quantity: order.quantity,
          name: "Maxima External Ticket",
        },
      ],
      credit_card: { secure: true },
      expiry: {
        start_time: formatMidtransTimestamp(order.createdAt),
        duration: config.expiryMinutes,
        unit: "minutes",
      },
    });

    const snapToken =
      typeof snapTransaction.token === "string" ? snapTransaction.token : null;
    const snapRedirectUrl =
      typeof snapTransaction.redirect_url === "string"
        ? snapTransaction.redirect_url
        : null;

    if (!snapToken || !snapRedirectUrl) {
      throw new Error(
        "Midtrans Snap response did not include token and redirect_url.",
      );
    }

    return markOrderAwaitingPayment(order, snapToken, snapRedirectUrl);
  } catch (error) {
    if (orderIdForFailure) {
      const order = await findTicketOrderById(orderIdForFailure);
      if (order) await markOrderFailed(order);
    }
    throw error;
  }
};

const sendCreateOrderError = (error: unknown, res: Response): void => {
  if (error instanceof ActiveTicketOrderError) {
    res.status(409).json({
      message: error.message,
      order: toTicketOrderResponse(error.order),
    });
    return;
  }

  const message = error instanceof Error ? error.message : "Unknown error.";
  const isConfigOrProviderError =
    message.startsWith("MIDTRANS_") ||
    message.includes("Midtrans") ||
    message.includes("TICKET_EXTERNAL") ||
    message.includes("PAYMENT_EXPIRY");
  res.status(isConfigOrProviderError ? 502 : 400).json({ message });
};

const postTicketOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = assertAuthenticatedUser(req);
    const validationResult = createOrderSchema.safeParse(req.body);
    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const config = getTicketOrderConfig();
    const { quantity } = validationResult.data;
    if (quantity < 1 || quantity > config.maxQuantity) {
      res.status(400).json({
        message: `Quantity must be between 1 and ${config.maxQuantity}.`,
      });
      return;
    }

    const referralCode = await validateReferralCode(
      validationResult.data.referralCode,
    );

    const buyer = await ExternalUserModel.findByPk(user.id);
    if (!buyer) {
      res.status(404).json({ message: "External user not found." });
      return;
    }

    const updated = await createSnapBackedTicketOrder(
      user.id,
      buyer,
      quantity,
      config,
      referralCode,
    );

    res.status(201).json(toTicketOrderResponse(updated));
  } catch (error) {
    sendCreateOrderError(error, res);
  }
};

const postTicketOrderCancelAndReplace = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const user = assertAuthenticatedUser(req);
    const { id } = idParamSchema.parse(req.params);
    const validationResult = createOrderSchema.safeParse(req.body);
    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const config = getTicketOrderConfig();
    const { quantity } = validationResult.data;
    if (quantity < 1 || quantity > config.maxQuantity) {
      res.status(400).json({
        message: `Quantity must be between 1 and ${config.maxQuantity}.`,
      });
      return;
    }

    const referralCode = await validateReferralCode(
      validationResult.data.referralCode,
    );

    const order = await findTicketOrderById(id);
    if (!order) {
      res.status(404).json({ message: "Ticket order not found." });
      return;
    }
    if (order.externalUserId !== user.id) {
      res.status(403).json({ message: "Forbidden." });
      return;
    }

    let current = await applyLazyLocalExpiry(order);
    if (current.status === "pending" || current.status === "awaiting_payment") {
      current = await cancelTicketOrderAtProvider(current);
    }

    if (current.status === "paid") {
      res.status(409).json({
        message:
          "This order was already paid. Your tickets are being prepared.",
        order: toTicketOrderResponse(current),
      });
      return;
    }
    if (current.status === "pending" || current.status === "awaiting_payment") {
      res.status(409).json({
        message:
          "The previous payment could not be cancelled. Continue it or try again later.",
        order: toTicketOrderResponse(current),
      });
      return;
    }

    const buyer = await ExternalUserModel.findByPk(user.id);
    if (!buyer) {
      res.status(404).json({ message: "External user not found." });
      return;
    }

    const replacement = await createSnapBackedTicketOrder(
      user.id,
      buyer,
      quantity,
      config,
      referralCode,
    );
    res.status(201).json(toTicketOrderResponse(replacement));
  } catch (error) {
    if (error instanceof InvalidReferralCodeError) {
      res.status(400).json({ message: error.message });
      return;
    }
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: getValidationMessage(error) });
      return;
    }
    if (error instanceof ActiveTicketOrderError) {
      sendCreateOrderError(error, res);
      return;
    }

    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(502).json({
      message: `The previous payment could not be safely cancelled. ${message}`,
    });
  }
};

const postTicketOrderCancel = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const user = assertAuthenticatedUser(req);
    const { id } = idParamSchema.parse(req.params);
    const order = await findTicketOrderById(id);

    if (!order) {
      res.status(404).json({ message: "Ticket order not found." });
      return;
    }
    if (order.externalUserId !== user.id) {
      res.status(403).json({ message: "Forbidden." });
      return;
    }

    let current = await applyLazyLocalExpiry(order);
    if (current.status === "pending" || current.status === "awaiting_payment") {
      current = await cancelTicketOrderAtProvider(current);
    }

    if (current.status === "paid") {
      res.status(409).json({
        message:
          "This order was already paid. Your tickets are being prepared.",
        order: toTicketOrderResponse(current),
      });
      return;
    }
    if (current.status === "pending" || current.status === "awaiting_payment") {
      res.status(409).json({
        message:
          "The previous payment could not be cancelled. Continue it or try again later.",
        order: toTicketOrderResponse(current),
      });
      return;
    }

    res.status(200).json(toTicketOrderResponse(current));
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: getValidationMessage(error) });
      return;
    }

    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(502).json({
      message: `The previous payment could not be safely cancelled. ${message}`,
    });
  }
};

const getTicketOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = assertAuthenticatedUser(req);
    const { id } = idParamSchema.parse(req.params);
    const order = await findTicketOrderById(id);

    if (!order) {
      res.status(404).json({ message: "Ticket order not found." });
      return;
    }

    if (user.role === "external" && order.externalUserId !== user.id) {
      res.status(403).json({ message: "Forbidden." });
      return;
    }

    const current = await applyLazyLocalExpiry(order);
    res.status(200).json(toTicketOrderResponse(current));
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const getTicketOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = assertAuthenticatedUser(req);
    const { page, limit } = listOrdersQuerySchema.parse(req.query);
    const { count, rows } = await findTicketOrdersByExternalUserId(user.id, {
      limit,
      offset: (page - 1) * limit,
    });
    const currentOrders = await Promise.all(
      rows.map((order) => applyLazyLocalExpiry(order)),
    );
    const response: TicketOrderListResponse = {
      data: currentOrders.map(toTicketOrderResponse),
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    };

    res.status(200).json(response);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const postTicketOrderResync = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const order = await findTicketOrderById(id);

    if (!order) {
      res.status(404).json({ message: "Ticket order not found." });
      return;
    }

    const previousStatus = order.status;
    const updated = await resyncTicketOrder(order);
    res.status(200).json({
      id: order.id,
      midtransOrderId: order.midtransOrderId,
      previousStatus,
      newStatus: updated.status,
    });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const postTicketOrdersBulkResync = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const query = bulkResyncQuerySchema.parse(req.query);
    const orders = await findOpenTicketOrders({
      olderThanMinutes: query.olderThanMinutes,
      ticketOrderIds: query.ticketOrderId,
    });

    const summaries = [];
    for (const order of orders) {
      summaries.push(await resyncTicketOrderSummary(order));
      if (orders.indexOf(order) < orders.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }

    res.status(200).json(summaries);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  getTicketOrder,
  getTicketOrders,
  postTicketOrderCancel,
  postTicketOrder,
  postTicketOrderCancelAndReplace,
  postTicketOrderResync,
  postTicketOrdersBulkResync,
};
