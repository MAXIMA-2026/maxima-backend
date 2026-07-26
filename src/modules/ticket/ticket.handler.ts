import type { Request, Response } from "express";
import { z } from "zod";
import TicketExternal from "../../models/ticketexternal.model.js";
import TicketInternal from "../../models/ticketinternal.model.js";
import {
  findExternalTicketByPk,
  findExternalTicketsByExternalUserId,
} from "./external/external.repo.js";
import {
  findInternalTicketByPk,
  findInternalTicketsByMahasiswaId,
} from "./internal/internal.repo.js";
import {
  findActiveTicketQrTokenByToken,
  getTicketQrPayload,
  TICKET_TYPES,
} from "./qr/qr.repo.js";

const scanTokenSchema = z.object({
  token: z.string().trim().min(1, "QR token is required."),
});

const getValidationMessage = (error: z.ZodError): string => {
  return error.issues[0]?.message ?? "Invalid request.";
};

const getMyTickets = async (req: Request, res: Response): Promise<void> => {
  //TO-DO: Replace this manual contract after ticket owner auth is finalized.
  if (req.user.role === "mahasiswa") {
    const tickets = await findInternalTicketsByMahasiswaId(req.user.id);
    const ticketsWithQrPayload = await Promise.all(
      tickets.map(async (ticket) => ({
        ...ticket.toJSON(),
        qrPayload: await getTicketQrPayload(TICKET_TYPES.internal, ticket.id),
      })),
    );

    res.status(200).json({
      ticketInternal: ticketsWithQrPayload,
      ticketExternal: null,
    });
    return;
  }

  if (req.user.role === "external") {
    const tickets = await findExternalTicketsByExternalUserId(req.user.id);
    const ticketsWithQrPayload = await Promise.all(
      tickets.map(async (ticket) => ({
        ...ticket.toJSON(),
        qrPayload: await getTicketQrPayload(TICKET_TYPES.external, ticket.id),
      })),
    );

    res.status(200).json({
      ticketInternal: null,
      ticketExternal: ticketsWithQrPayload,
    });
    return;
  }

  res.status(403).json({ message: "Ticket owner access required." });
};

const verifyTicketByQr = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = scanTokenSchema.parse(req.body);
    const tokenRecord = await findActiveTicketQrTokenByToken(token);

    if (!tokenRecord) {
      res
        .status(404)
        .json({ message: "QR token is invalid or has been revoked." });
      return;
    }

    if (tokenRecord.ticketInternalId) {
      const ticket = await findInternalTicketByPk(tokenRecord.ticketInternalId);

      if (!ticket) {
        res.status(404).json({ message: "Ticket was not found." });
        return;
      }

      if (ticket.checkedInAt) {
        res
          .status(409)
          .json({ message: "Ticket has already been checked in." });
        return;
      }

      res.status(200).json({
        ticketInternal: ticket,
        ticketExternal: null,
      });
      return;
    }

    if (!tokenRecord.ticketExternalId) {
      res.status(404).json({ message: "Ticket was not found." });
      return;
    }

    const ticket = await findExternalTicketByPk(tokenRecord.ticketExternalId);

    if (!ticket) {
      res.status(404).json({ message: "Ticket was not found." });
      return;
    }

    if (!ticket.paidAt) {
      res.status(409).json({ message: "Ticket has not been paid." });
      return;
    }

    if (ticket.checkedInAt) {
      res.status(409).json({ message: "Ticket has already been checked in." });
      return;
    }

    res.status(200).json({
      ticketInternal: null,
      ticketExternal: ticket,
    });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

const confirmTicketByQr = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { token } = scanTokenSchema.parse(req.body);
    const tokenRecord = await findActiveTicketQrTokenByToken(token);

    if (!tokenRecord) {
      res
        .status(404)
        .json({ message: "QR token is invalid or has been revoked." });
      return;
    }

    const checkedInAt = new Date();

    if (tokenRecord.ticketInternalId) {
      const existingTicket = await findInternalTicketByPk(
        tokenRecord.ticketInternalId,
      );

      if (!existingTicket) {
        res.status(404).json({ message: "Ticket was not found." });
        return;
      }

      const [updatedCount] = await TicketInternal.update(
        { checkedInAt },
        {
          where: {
            id: tokenRecord.ticketInternalId,
            checkedInAt: null,
          },
        },
      );

      if (updatedCount === 0) {
        res
          .status(409)
          .json({ message: "Ticket has already been checked in." });
        return;
      }

      const ticket = await findInternalTicketByPk(existingTicket.id);

      if (!ticket) {
        res.status(404).json({ message: "Ticket was not found." });
        return;
      }

      res.status(200).json({
        checkedInAt,
        ticketInternal: ticket,
        ticketExternal: null,
      });
      return;
    }

    if (!tokenRecord.ticketExternalId) {
      res.status(404).json({ message: "Ticket was not found." });
      return;
    }

    const existingTicket = await findExternalTicketByPk(
      tokenRecord.ticketExternalId,
    );

    if (!existingTicket) {
      res.status(404).json({ message: "Ticket was not found." });
      return;
    }

    if (!existingTicket.paidAt) {
      res.status(409).json({ message: "Ticket has not been paid." });
      return;
    }

    const [updatedCount] = await TicketExternal.update(
      { checkedInAt },
      {
        where: {
          id: tokenRecord.ticketExternalId,
          checkedInAt: null,
        },
      },
    );

    if (updatedCount === 0) {
      res.status(409).json({ message: "Ticket has already been checked in." });
      return;
    }

    const ticket = await findExternalTicketByPk(tokenRecord.ticketExternalId);

    if (!ticket) {
      res.status(404).json({ message: "Ticket was not found." });
      return;
    }

    res.status(200).json({
      checkedInAt,
      ticketInternal: null,
      ticketExternal: ticket,
    });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

export { confirmTicketByQr, getMyTickets, verifyTicketByQr };
