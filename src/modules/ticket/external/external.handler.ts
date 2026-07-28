import type { Request, Response } from "express";
import { z } from "zod";
import {
  createExternalTicket as createExternalTicketRecord,
  deleteExternalTicket as deleteExternalTicketRecord,
  findAllExternalTickets,
  findExternalTicketByPk,
  findExternalTicketsByExternalUserId,
  updateExternalTicket as updateExternalTicketRecord,
} from "./external.repo.js";
import { issueTicketQrToken, TICKET_TYPES } from "../qr/qr.repo.js";
import sequelize from "../../../models/index.js";
import { enqueueMail } from "../../../mail/mailer.queue.js";
import { MailType } from "../../../mail/mailer.types.js";

const assertAuthenticatedUser = (
  req: Request,
): NonNullable<Request["user"]> => {
  if (!req.user) {
    throw new Error("Authenticated user is required.");
  }
  return req.user;
};

const idParamSchema = z.object({
  id: z.uuid("Ticket ID must be a valid UUID."),
});

const createExternalTicketSchema = z.object({
  externalUserId: z.uuid("External user ID must be a valid UUID."),
  name: z.string().trim().min(1, "Name is required."),
  email: z.email("Email must be a valid email address."),
  whatsapp: z.string().trim().min(1, "Whatsapp is required."),
});

const getValidationMessage = (error: z.ZodError): string => {
  return error.issues[0]?.message ?? "Invalid request.";
};

const listExternalTickets = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const tickets = await findAllExternalTickets();
  res.status(200).json(tickets);
};

const listMyExternalTickets = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const user = assertAuthenticatedUser(req);
  const tickets = await findExternalTicketsByExternalUserId(user.id);
  res.status(200).json(tickets);
};

const getExternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const ticket = await findExternalTicketByPk(id);

    if (!ticket) {
      res.status(404).json({ message: "External ticket not found." });
      return;
    }

    res.status(200).json(ticket);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

const postExternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = createExternalTicketSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const ticket = await createExternalTicketRecord(validationResult.data);
    res.status(201).json(ticket);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

// external.handler.ts
const manualPaymentExternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const result = await sequelize.transaction(async (t) => {
      const ticket = await updateExternalTicketRecord(
        id,
        { paidAt: new Date() },
        { transaction: t },
      );
      if (!ticket) return null;

      const { qrPayload } = await issueTicketQrToken(
        TICKET_TYPES.external,
        ticket.id,
        { transaction: t },
      );

      await enqueueMail(
        {
          type: MailType.EXTERNAL_TICKET_MANUAL_PAYMENT,
          payload: {
            ticketId: ticket.id,
            qrPayload,
          },
        },
        t,
      );

      return { ticket, qrPayload };
    });

    if (!result) {
      res.status(404).json({ message: "External ticket not found." });
      return;
    }

    res.status(200).json({
      ...result.ticket.toJSON(),
      qrPayload: result.qrPayload,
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
const manualCheckInExternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const updated = await updateExternalTicketRecord(id, {
      checkedInAt: new Date(),
    });

    if (!updated) {
      res.status(404).json({ message: "External ticket not found." });
      return;
    }

    res.status(200).json(updated);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

const deleteExternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const deleted = await deleteExternalTicketRecord(id);

    if (!deleted) {
      res.status(404).json({ message: "External ticket not found." });
      return;
    }

    res.status(204).send();
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  deleteExternalTicket,
  getExternalTicket,
  listExternalTickets,
  listMyExternalTickets,
  manualCheckInExternalTicket,
  manualPaymentExternalTicket,
  postExternalTicket,
};
