import express from "express";
import authenticate from "../../../middlewares/authenticate.middleware.js";
import authorize from "../../../middlewares/authorize.middleware.js";
import requireExternalProfile from "../../../middlewares/requireExternalProfile.middleware.js";
import requireFeatureFlag from "../../../middlewares/requireFeatureFlag.middleware.js";
import {
  getTicketOrder,
  getTicketOrders,
  postTicketOrderCancel,
  postTicketOrder,
  postTicketOrderCancelAndReplace,
  postTicketOrderResync,
  postTicketOrdersBulkResync,
} from "./order.handler.js";

const ticketOrderRouter = express.Router();

ticketOrderRouter.get(
  "/",
  authenticate,
  authorize("external"),
  requireExternalProfile,
  getTicketOrders,
);

ticketOrderRouter.post(
  "/",
  authenticate,
  authorize("external"),
  requireExternalProfile,
  requireFeatureFlag("ticket_purchases"),
  postTicketOrder,
);
ticketOrderRouter.post(
  "/:id/cancel-and-replace",
  authenticate,
  authorize("external"),
  requireExternalProfile,
  requireFeatureFlag("ticket_purchases"),
  postTicketOrderCancelAndReplace,
);
ticketOrderRouter.post(
  "/:id/cancel",
  authenticate,
  authorize("external"),
  requireExternalProfile,
  requireFeatureFlag("ticket_purchases"),
  postTicketOrderCancel,
);
ticketOrderRouter.post(
  "/resync",
  authenticate,
  authorize("panitia"),
  postTicketOrdersBulkResync,
);
ticketOrderRouter.get(
  "/:id",
  authenticate,
  authorize("external", "panitia"),
  requireExternalProfile,
  getTicketOrder,
);
ticketOrderRouter.post(
  "/:id/resync",
  authenticate,
  authorize("panitia"),
  postTicketOrderResync,
);

export default ticketOrderRouter;
