import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, { authorizeDivisi } from "../../middlewares/authorize.middleware.js";
import {
  confirmTicketByQr,
  getMyTickets,
  verifyTicketByQr,
} from "./ticket.handler.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const ticketRouter = express.Router();

ticketRouter.use(authenticate)
ticketRouter.get("/me", getMyTickets);
ticketRouter.post(
  "/check-in/verify",
  authorizeDivisi([DIVISIONS.Dockmaster,DIVISIONS.Navigator]),
  verifyTicketByQr,
);
ticketRouter.post(
  "/check-in/confirm",
  authorizeDivisi([DIVISIONS.Dockmaster,DIVISIONS.Navigator]),
  confirmTicketByQr,
);

export default ticketRouter;
