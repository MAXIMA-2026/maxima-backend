import express from "express";
import authenticate from "../../../middlewares/authenticate.middleware.js";
import authorize from "../../../middlewares/authorize.middleware.js";
import { authorizeDivisi } from "../../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../../constants/division.constants.js";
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
externalTicketRouter.get(
  "/",
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  listExternalTickets,
);
externalTicketRouter.get(
  "/:id",
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  getExternalTicket,
);
externalTicketRouter.post(
  "/",
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  postExternalTicket,
);
externalTicketRouter.patch(
  "/:id/manual-payment",
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  manualPaymentExternalTicket,
);
externalTicketRouter.patch(
  "/:id/manual-check-in",
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  manualCheckInExternalTicket,
);
externalTicketRouter.delete(
  "/:id",
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  deleteExternalTicket,
);

export default externalTicketRouter;
