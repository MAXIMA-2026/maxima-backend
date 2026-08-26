import express from "express";
import { DIVISIONS } from "../../../constants/division.constants.js";
import authenticate from "../../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../../middlewares/authorize.middleware.js";
import requireFeatureFlag from "../../../middlewares/requireFeatureFlag.middleware.js";
import {
  claimMyInternalTicket,
  deleteInternalTicket,
  getInternalTicket,
  listInternalTickets,
  manualCheckInInternalTicket,
  postInternalTicket,
} from "./internal.handler.js";

const internalTicketRouter = express.Router();

internalTicketRouter.post(
  "/claim",
  authenticate,
  authorize("mahasiswa"),
  requireFeatureFlag("ticket_purchases"),
  claimMyInternalTicket,
);

internalTicketRouter.use(
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
);
internalTicketRouter.get("/", listInternalTickets);
internalTicketRouter.get("/:id", getInternalTicket);
internalTicketRouter.post("/", postInternalTicket);
internalTicketRouter.patch("/:id/manual-check-in", manualCheckInInternalTicket);
internalTicketRouter.delete("/:id", deleteInternalTicket);

export default internalTicketRouter;
