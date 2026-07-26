export type PaymentResult =
  | "paid"
  | "pending"
  | "failed"
  | "cancelled"
  | "expired"
  | "ignored";

const mapTransactionStatus = (
  transactionStatus: string,
  fraudStatus?: string | null,
): PaymentResult => {
  switch (transactionStatus) {
    case "settlement":
      return "paid";
    case "capture":
      return fraudStatus === "accept" ? "paid" : "pending";
    case "pending":
      return "pending";
    case "deny":
    case "failure":
      return "failed";
    case "cancel":
      return "cancelled";
    case "expire":
      return "expired";
    case "refund":
    case "partial_refund":
      return "ignored";
    default:
      return "ignored";
  }
};

export { mapTransactionStatus };
