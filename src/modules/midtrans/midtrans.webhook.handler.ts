import type { Request, Response } from "express";
import { z } from "zod";
import {
  applyPaymentResult,
  findTicketOrderByMidtransOrderId,
} from "../ticket/external/order.repo.js";
import { getMidtransServerKey } from "./midtrans.client.js";
import { verifyNotificationSignature } from "./midtrans.signature.js";
import { mapTransactionStatus } from "./midtrans.status.js";

const notificationSchema = z.object({
  order_id: z.string().min(1),
  status_code: z.string().min(1),
  gross_amount: z.string().min(1),
  signature_key: z.string().min(1),
  transaction_status: z.string().min(1),
  fraud_status: z.string().optional().nullable(),
  payment_type: z.string().optional().nullable(),
});

const handleMidtransStatus = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const validationResult = notificationSchema.safeParse(req.body);
  if (!validationResult.success) {
    res.status(400).json({ message: "Invalid Midtrans notification payload." });
    return;
  }

  const payload = validationResult.data;
  const isValidSignature = verifyNotificationSignature(
    {
      order_id: payload.order_id,
      status_code: payload.status_code,
      gross_amount: payload.gross_amount,
      signature_key: payload.signature_key,
    },
    getMidtransServerKey(),
  );

  if (!isValidSignature) {
    console.warn("Rejected Midtrans notification with invalid signature.", {
      orderId: payload.order_id,
      statusCode: payload.status_code,
      transactionStatus: payload.transaction_status,
    });
    res.status(401).json({ message: "Invalid Midtrans signature." });
    return;
  }

  const paymentResult = mapTransactionStatus(
    payload.transaction_status,
    payload.fraud_status,
  );

  if (paymentResult === "ignored") {
    console.warn("Ignored Midtrans notification status.", {
      orderId: payload.order_id,
      transactionStatus: payload.transaction_status,
      fraudStatus: payload.fraud_status,
    });
  }

  const order = await findTicketOrderByMidtransOrderId(payload.order_id);
  if (!order) {
    console.warn("Received Midtrans notification for unknown order.", {
      orderId: payload.order_id,
      transactionStatus: payload.transaction_status,
    });
    res.status(200).json({ message: "Midtrans notification ignored." });
    return;
  }

  if (order.status === "paid") {
    res.status(200).json({ message: "Midtrans notification already applied." });
    return;
  }

  await applyPaymentResult(order, paymentResult, {
    transactionStatus: payload.transaction_status,
    paymentType: payload.payment_type,
  });

  res.status(200).json({
    message: "Midtrans notification applied.",
    paymentResult,
  });
};

export { handleMidtransStatus };
