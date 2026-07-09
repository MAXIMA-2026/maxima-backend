import express from "express";
import {
  deleteExternalTicket,
  getExternalTicket,
  listExternalTickets,
  manualCheckInExternalTicket,
  manualPaymentExternalTicket,
  postExternalTicket,
} from "./external.handler.js";

const externalTicketRouter = express.Router();

externalTicketRouter.get("/", listExternalTickets);
externalTicketRouter.get("/:id", getExternalTicket);
externalTicketRouter.post("/", postExternalTicket);
externalTicketRouter.patch("/:id/manual-payment", manualPaymentExternalTicket);
externalTicketRouter.patch("/:id/manual-check-in", manualCheckInExternalTicket);
externalTicketRouter.delete("/:id", deleteExternalTicket);

export default externalTicketRouter;
