import express from "express";
import { handleMidtransStatus } from "./midtrans.webhook.handler.js";

const midtransRouter = express.Router();

midtransRouter.post("/status", handleMidtransStatus);

export default midtransRouter;
