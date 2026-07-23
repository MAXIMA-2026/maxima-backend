import express from "express";
import authenticate from "../../../middlewares/authenticate.middleware.js";
import authorize from "../../../middlewares/authorize.middleware.js";
import ticketOrderRouter from "./order.router.js";
import {
  deleteExternalTicket,
  getExternalTicket,
  listExternalTickets,
  listMyExternalTickets,
  manualCheckInExternalTicket,
  manualPaymentExternalTicket,
  postExternalTicket,
} from "./external.handler.js";

const externalTicketRouter = express.Router();

externalTicketRouter.use("/orders", ticketOrderRouter);
externalTicketRouter.get(
  "/me",
  authenticate,
  authorize("external"),
  listMyExternalTickets,
);
externalTicketRouter.get("/", listExternalTickets);
externalTicketRouter.get("/:id", getExternalTicket);
externalTicketRouter.post(
  "/",
  authenticate,
  authorize("panitia"),
  postExternalTicket,
);
externalTicketRouter.patch(
  "/:id/manual-payment",
  authenticate,
  authorize("panitia"),
  manualPaymentExternalTicket,
);
externalTicketRouter.patch(
  "/:id/manual-check-in",
  authenticate,
  authorize("panitia"),
  manualCheckInExternalTicket,
);
externalTicketRouter.delete(
  "/:id",
  authenticate,
  authorize("panitia"),
  deleteExternalTicket,
);

export default externalTicketRouter;
