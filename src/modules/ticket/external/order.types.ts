import type { TicketOrderStatus } from "../../../models/ticketorder.model.js";

export interface CreateTicketOrderInput {
  quantity: number;
  referralCode?: string;
}

export interface TicketOrderResponse {
  id: string;
  externalUserId: string;
  quantity: number;
  unitPriceIdr: number;
  grossAmountIdr: number;
  referralCode: string | null;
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

export interface TicketOrderListResponse {
  data: TicketOrderResponse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ResyncSummary {
  id: string;
  midtransOrderId: string;
  previousStatus: TicketOrderStatus;
  newStatus?: TicketOrderStatus;
  error?: string;
}
