import type { Request, Response } from "express";
import { z } from "zod";
import {
  createInternalTicket as createInternalTicketRecord,
  deleteInternalTicket as deleteInternalTicketRecord,
  findAllInternalTickets,
  findInternalTicketByPk,
  updateInternalTicket as updateInternalTicketRecord,
} from "./internal.repo.js";
import { issueTicketQrToken, TICKET_TYPES } from "../qr/qr.repo.js";
import { claimInternalTicketForMahasiswa } from "./internal.service.js";

const idParamSchema = z.object({
  id: z.uuid("Ticket ID must be a valid UUID."),
});

const createInternalTicketSchema = z.object({
  mahasiswaUserId: z.uuid("Mahasiswa user ID must be a valid UUID."),
});

const getValidationMessage = (error: z.ZodError): string => {
  return error.issues[0]?.message ?? "Invalid request.";
};

const listInternalTickets = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const tickets = await findAllInternalTickets();
  res.status(200).json(tickets);
};

const getInternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const ticket = await findInternalTicketByPk(id);

    if (!ticket) {
      res.status(404).json({ message: "Internal ticket not found." });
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

const postInternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = createInternalTicketSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const ticket = await createInternalTicketRecord(validationResult.data);
    const { qrPayload } = await issueTicketQrToken(
      TICKET_TYPES.internal,
      ticket.id,
    );

    res.status(201).json({
      ...ticket.toJSON(),
      qrPayload,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const claimMyInternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  if (!req.user || req.user.role !== "mahasiswa") {
    res.status(403).json({ message: "Mahasiswa access required." });
    return;
  }

  try {
    const { created, qrPayload, ticket } =
      await claimInternalTicketForMahasiswa(req.user.id);

    res.status(created ? 201 : 200).json({
      ...ticket.toJSON(),
      qrPayload,
    });
  } catch {
    res.status(500).json({
      message: "Could not claim internal ticket. Please try again.",
    });
  }
};

const manualCheckInInternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const updated = await updateInternalTicketRecord(id, {
      checkedInAt: new Date(),
    });

    if (!updated) {
      res.status(404).json({ message: "Internal ticket not found." });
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

const deleteInternalTicket = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const deleted = await deleteInternalTicketRecord(id);

    if (!deleted) {
      res.status(404).json({ message: "Internal ticket not found." });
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
  claimMyInternalTicket,
  deleteInternalTicket,
  getInternalTicket,
  listInternalTickets,
  manualCheckInInternalTicket,
  postInternalTicket,
};
