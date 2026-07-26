import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import {
  confirmTicketByQr,
  getMyTickets,
  verifyTicketByQr,
} from "./ticket.handler.js";

const ticketRouter = express.Router();

ticketRouter.get("/me", authenticate, getMyTickets);
ticketRouter.post(
  "/check-in/verify",
  authenticate,
  authorize("panitia"),
  verifyTicketByQr,
);
ticketRouter.post(
  "/check-in/confirm",
  authenticate,
  authorize("panitia"),
  confirmTicketByQr,
);

export default ticketRouter;
