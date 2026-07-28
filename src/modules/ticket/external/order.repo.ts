import { randomUUID } from "crypto";
import { Op, type Transaction } from "sequelize";
import ExternalUserModel from "../../../models/externaluser.model.js";
import {
  sequelize,
  TicketExternal,
  TicketOrderModel,
} from "../../../models/index.js";
import type { TicketOrderStatus } from "../../../models/ticketorder.model.js";
import type { PaymentResult } from "../../midtrans/midtrans.status.js";
import {
  cancelTransaction,
  getTransactionStatus,
  type MidtransResponse,
} from "../../midtrans/midtrans.client.js";
import { mapTransactionStatus } from "../../midtrans/midtrans.status.js";
import { issueTicketQrToken, TICKET_TYPES } from "../qr/qr.repo.js";
import type { ResyncSummary, TicketOrderResponse } from "./order.types.js";
import { enqueueMail } from "../../../mail/mailer.queue.js";
import { MailType } from "../../../mail/mailer.types.js";

interface CreatePendingOrderInput {
  externalUserId: string;
  quantity: number;
  unitPriceIdr: number;
  expiresAt: Date;
  referralCode: string | null;
}

interface ApplyPaymentResultInput {
  transactionStatus?: string | null;
  paymentType?: string | null;
  paidAt?: Date;
}

interface MidtransApiError extends Error {
  httpStatusCode?: number | string | null;
  ApiResponse?: {
    status_code?: number | string;
    status_message?: string;
  } | null;
}

class ActiveTicketOrderError extends Error {
  constructor(readonly order: TicketOrderModel) {
    super("An unfinished ticket order already exists.");
    this.name = "ActiveTicketOrderError";
  }
}

const OPEN_ORDER_STATUSES: TicketOrderStatus[] = [
  "pending",
  "awaiting_payment",
];

const isMidtransTransactionNotFound = (
  error: unknown,
): error is MidtransApiError => {
  if (!(error instanceof Error)) return false;

  const candidate = error as MidtransApiError;
  const statusCode = Number(
    candidate.httpStatusCode ?? candidate.ApiResponse?.status_code,
  );
  const statusMessage = candidate.ApiResponse?.status_message ?? error.message;
  return (
    statusCode === 404 &&
    /transaction (does not|doesn't) exist/i.test(statusMessage)
  );
};

const toTicketOrderResponse = (
  order: TicketOrderModel,
): TicketOrderResponse => ({
  id: order.id,
  externalUserId: order.externalUserId,
  quantity: order.quantity,
  unitPriceIdr: order.unitPriceIdr,
  grossAmountIdr: order.grossAmountIdr,
  referralCode: order.referralCode ?? null,
  midtransOrderId: order.midtransOrderId,
  status: order.status,
  snapToken: order.snapToken ?? null,
  snapRedirectUrl: order.snapRedirectUrl ?? null,
  transactionStatus: order.transactionStatus ?? null,
  paymentType: order.paymentType ?? null,
  expiresAt: order.expiresAt.toISOString(),
  paidAt: order.paidAt ? order.paidAt.toISOString() : null,
  createdAt: order.createdAt.toISOString(),
  updatedAt: order.updatedAt.toISOString(),
});

const createPendingTicketOrder = async (
  input: CreatePendingOrderInput,
): Promise<TicketOrderModel> =>
  sequelize.transaction(async (transaction) => {
    const buyer = await ExternalUserModel.findByPk(input.externalUserId, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!buyer) {
      throw new Error("External user not found.");
    }

    await TicketOrderModel.update(
      { status: "expired" },
      {
        where: {
          externalUserId: input.externalUserId,
          status: { [Op.in]: OPEN_ORDER_STATUSES },
          expiresAt: { [Op.lt]: new Date() },
        },
        transaction,
      },
    );

    const activeOrder = await TicketOrderModel.findOne({
      where: {
        externalUserId: input.externalUserId,
        status: { [Op.in]: OPEN_ORDER_STATUSES },
      },
      order: [["createdAt", "DESC"]],
      transaction,
    });
    if (activeOrder) {
      throw new ActiveTicketOrderError(activeOrder);
    }

    const id = randomUUID();
    return TicketOrderModel.create(
      {
        id,
        externalUserId: input.externalUserId,
        quantity: input.quantity,
        unitPriceIdr: input.unitPriceIdr,
        grossAmountIdr: input.unitPriceIdr * input.quantity,
        referralCode: input.referralCode,
        midtransOrderId: `EXT-${id}`,
        status: "pending",
        expiresAt: input.expiresAt,
      },
      { transaction },
    );
  });

const findTicketOrderById = async (
  id: string,
): Promise<TicketOrderModel | null> => TicketOrderModel.findByPk(id);

const findTicketOrderByMidtransOrderId = async (
  midtransOrderId: string,
): Promise<TicketOrderModel | null> =>
  TicketOrderModel.findOne({ where: { midtransOrderId } });

const findTicketOrdersByExternalUserId = async (
  externalUserId: string,
  options: { limit: number; offset: number },
): Promise<{ count: number; rows: TicketOrderModel[] }> =>
  TicketOrderModel.findAndCountAll({
    where: { externalUserId },
    limit: options.limit,
    offset: options.offset,
    order: [
      ["createdAt", "DESC"],
      ["id", "DESC"],
    ],
  });

const findOpenTicketOrders = async (options?: {
  olderThanMinutes?: number;
  ticketOrderIds?: string[];
}): Promise<TicketOrderModel[]> => {
  const where: Record<string, unknown> = {
    status: { [Op.in]: OPEN_ORDER_STATUSES },
  };

  if (options?.olderThanMinutes !== undefined) {
    where.createdAt = {
      [Op.lt]: new Date(Date.now() - options.olderThanMinutes * 60 * 1000),
    };
  }

  if (options?.ticketOrderIds?.length) {
    where.id = { [Op.in]: options.ticketOrderIds };
  }

  return TicketOrderModel.findAll({ where, order: [["createdAt", "ASC"]] });
};

const markOrderAwaitingPayment = async (
  order: TicketOrderModel,
  snapToken: string,
  snapRedirectUrl: string,
): Promise<TicketOrderModel> =>
  order.update({
    snapToken,
    snapRedirectUrl,
    status: "awaiting_payment",
  });

const markOrderFailed = async (
  order: TicketOrderModel,
  transactionStatus?: string | null,
): Promise<TicketOrderModel> =>
  order.update({
    status: "failed",
    transactionStatus: transactionStatus ?? order.transactionStatus,
  });

const markUnactivatedOrderCancelled = async (
  order: TicketOrderModel,
): Promise<TicketOrderModel> =>
  sequelize.transaction(async (transaction) => {
    const lockedOrder = await TicketOrderModel.findByPk(order.id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!lockedOrder) throw new Error("Ticket order not found.");

    if (!OPEN_ORDER_STATUSES.includes(lockedOrder.status)) {
      return lockedOrder;
    }

    return lockedOrder.update(
      {
        status: "cancelled",
        transactionStatus: "not_activated",
        snapToken: null,
        snapRedirectUrl: null,
      },
      { transaction },
    );
  });

const applyTerminalOrderStatus = async (
  order: TicketOrderModel,
  status: Exclude<PaymentResult, "paid" | "pending" | "ignored">,
  input: ApplyPaymentResultInput,
  transaction: Transaction,
): Promise<TicketOrderModel> =>
  order.update(
    {
      status,
      transactionStatus: input.transactionStatus ?? order.transactionStatus,
      paymentType: input.paymentType ?? order.paymentType,
    },
    { transaction },
  );

const materializePaidTickets = async (
  order: TicketOrderModel,
  paidAt: Date,
  transaction: Transaction,
): Promise<void> => {
  const buyer = await ExternalUserModel.findByPk(order.externalUserId, {
    transaction,
  });

  if (!buyer) {
    throw new Error("External user for ticket order was not found.");
  }

  const existingCount = await TicketExternal.count({
    where: { ticketOrderId: order.id },
    transaction,
  });

  if (existingCount > 0) {
    return;
  }

  const tickets = await TicketExternal.bulkCreate(
    Array.from({ length: order.quantity }, () => ({
      externalUserId: order.externalUserId,
      ticketOrderId: order.id,
      name: buyer.name,
      email: buyer.email,
      whatsapp: buyer.whatsapp,
      paidAt,
    })),
    { transaction },
  );

  const issuedTokens = await Promise.all(
      tickets.map((ticket) =>
        issueTicketQrToken(TICKET_TYPES.external, ticket.id, { transaction }),
      ),
    );

    await enqueueMail(
      {
        type: MailType.EXTERNAL_TICKET_ORDER_PAID,
        payload: {
          orderId: order.id,
          externalUserId: order.externalUserId,
          grossAmountIdr: order.grossAmountIdr,
          quantity: order.quantity,
          paidAt: paidAt.toISOString(),
          tickets: tickets.map((t, i) => ({
            ticketId: t.id,
            qrPayload: issuedTokens[i].qrPayload,
          })),
        },
      },
      transaction,
    );
};

const applyPaymentResult = async (
  order: TicketOrderModel,
  result: PaymentResult,
  input: ApplyPaymentResultInput = {},
): Promise<TicketOrderModel> =>
  sequelize.transaction(async (transaction) => {
    const lockedOrder = await TicketOrderModel.findByPk(order.id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!lockedOrder) {
      throw new Error("Ticket order not found.");
    }

    if (lockedOrder.status === "paid") {
      return lockedOrder;
    }

    if (result === "pending" || result === "ignored") {
      return lockedOrder;
    }

    if (result === "paid") {
      const paidAt = input.paidAt ?? new Date();
      await lockedOrder.update(
        {
          status: "paid",
          paidAt,
          transactionStatus:
            input.transactionStatus ?? lockedOrder.transactionStatus,
          paymentType: input.paymentType ?? lockedOrder.paymentType,
        },
        { transaction },
      );
      await materializePaidTickets(lockedOrder, paidAt, transaction);
      return lockedOrder;
    }

    return applyTerminalOrderStatus(lockedOrder, result, input, transaction);
  });

const applyLazyLocalExpiry = async (
  order: TicketOrderModel,
  now = new Date(),
): Promise<TicketOrderModel> => {
  if (
    OPEN_ORDER_STATUSES.includes(order.status) &&
    order.expiresAt.getTime() < now.getTime()
  ) {
    await order.update({ status: "expired" });
  }

  return order;
};

const mapMidtransResponseToPaymentResult = (
  response: MidtransResponse,
): {
  result: PaymentResult;
  transactionStatus: string | null;
  paymentType: string | null;
} => {
  const transactionStatus =
    typeof response.transaction_status === "string"
      ? response.transaction_status
      : null;
  const fraudStatus =
    typeof response.fraud_status === "string" ? response.fraud_status : null;
  const paymentType =
    typeof response.payment_type === "string" ? response.payment_type : null;

  if (!transactionStatus) {
    throw new Error(
      "Midtrans status response did not include transaction_status.",
    );
  }

  return {
    result: mapTransactionStatus(transactionStatus, fraudStatus),
    transactionStatus,
    paymentType,
  };
};

const resyncTicketOrder = async (
  order: TicketOrderModel,
): Promise<TicketOrderModel> => {
  const response = await getTransactionStatus(order.midtransOrderId);
  const mapped = mapMidtransResponseToPaymentResult(response);
  return applyPaymentResult(order, mapped.result, {
    transactionStatus: mapped.transactionStatus,
    paymentType: mapped.paymentType,
  });
};

const cancelTicketOrderAtProvider = async (
  order: TicketOrderModel,
): Promise<TicketOrderModel> => {
  let cancellationError: unknown;
  let statusError: unknown;

  try {
    const response = await cancelTransaction(order.midtransOrderId);
    const mapped = mapMidtransResponseToPaymentResult(response);
    const updated = await applyPaymentResult(order, mapped.result, {
      transactionStatus: mapped.transactionStatus,
      paymentType: mapped.paymentType,
    });

    if (OPEN_ORDER_STATUSES.includes(updated.status)) {
      throw new Error("Midtrans did not confirm transaction cancellation.");
    }
    return updated;
  } catch (error) {
    cancellationError = error;
  }

  try {
    const synced = await resyncTicketOrder(order);
    if (!OPEN_ORDER_STATUSES.includes(synced.status)) {
      return synced;
    }
  } catch (error) {
    statusError = error;
  }

  if (
    isMidtransTransactionNotFound(cancellationError) &&
    isMidtransTransactionNotFound(statusError)
  ) {
    return markUnactivatedOrderCancelled(order);
  }

  throw cancellationError;
};

const resyncTicketOrderSummary = async (
  order: TicketOrderModel,
): Promise<ResyncSummary> => {
  const previousStatus = order.status;

  try {
    const updated = await resyncTicketOrder(order);
    return {
      id: order.id,
      midtransOrderId: order.midtransOrderId,
      previousStatus,
      newStatus: updated.status,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    return {
      id: order.id,
      midtransOrderId: order.midtransOrderId,
      previousStatus,
      error: message,
    };
  }
};

export {
  ActiveTicketOrderError,
  applyLazyLocalExpiry,
  applyPaymentResult,
  cancelTicketOrderAtProvider,
  createPendingTicketOrder,
  findOpenTicketOrders,
  findTicketOrderById,
  findTicketOrderByMidtransOrderId,
  findTicketOrdersByExternalUserId,
  markOrderAwaitingPayment,
  markOrderFailed,
  resyncTicketOrder,
  resyncTicketOrderSummary,
  toTicketOrderResponse,
};
