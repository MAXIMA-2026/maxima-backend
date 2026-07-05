import type { TicketOrderStatus } from "../../../models/ticketorder.model.js";

export interface CreateTicketOrderInput {
  quantity: number;
}

export interface TicketOrderResponse {
  id: string;
  externalUserId: string;
  quantity: number;
  unitPriceIdr: number;
  grossAmountIdr: number;
  midtransOrderId: string;
  status: TicketOrderStatus;
  snapToken: string | null;
  snapRedirectUrl: string | null;
  transactionStatus: string | null;
  paymentType: string | null;
  expiresAt: string;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ResyncSummary {
  id: string;
  midtransOrderId: string;
  previousStatus: TicketOrderStatus;
  newStatus?: TicketOrderStatus;
  error?: string;
}
