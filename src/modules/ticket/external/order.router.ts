import express from "express";
import authenticate from "../../../middlewares/authenticate.middleware.js";
import authorize from "../../../middlewares/authorize.middleware.js";
import {
  getTicketOrder,
  getTicketOrders,
  postTicketOrder,
  postTicketOrderResync,
  postTicketOrdersBulkResync,
} from "./order.handler.js";

const ticketOrderRouter = express.Router();

ticketOrderRouter.get(
  "/",
  authenticate,
  authorize("external"),
  getTicketOrders,
);

ticketOrderRouter.post(
  "/",
  authenticate,
  authorize("external"),
  postTicketOrder,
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
  getTicketOrder,
);
ticketOrderRouter.post(
  "/:id/resync",
  authenticate,
  authorize("panitia"),
  postTicketOrderResync,
);

export default ticketOrderRouter;
