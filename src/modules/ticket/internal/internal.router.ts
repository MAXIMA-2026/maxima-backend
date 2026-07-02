import express from "express";
import {
  deleteInternalTicket,
  getInternalTicket,
  listInternalTickets,
  manualCheckInInternalTicket,
  postInternalTicket,
} from "./internal.handler.js";

const internalTicketRouter = express.Router();

internalTicketRouter.get("/", listInternalTickets);
internalTicketRouter.get("/:id", getInternalTicket);
internalTicketRouter.post("/", postInternalTicket);
internalTicketRouter.patch("/:id/manual-check-in", manualCheckInInternalTicket);
internalTicketRouter.delete("/:id", deleteInternalTicket);

export default internalTicketRouter;
