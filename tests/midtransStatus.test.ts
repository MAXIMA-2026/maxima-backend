import { mapTransactionStatus } from "../src/modules/midtrans/midtrans.status.js";

describe("Midtrans transaction status mapping", () => {
  it("maps paid statuses", () => {
    expect(mapTransactionStatus("settlement")).toBe("paid");
    expect(mapTransactionStatus("capture", "accept")).toBe("paid");
  });

  it("keeps challenged capture and pending as pending", () => {
    expect(mapTransactionStatus("capture", "challenge")).toBe("pending");
    expect(mapTransactionStatus("capture")).toBe("pending");
    expect(mapTransactionStatus("pending")).toBe("pending");
  });

  it("maps terminal failure statuses", () => {
    expect(mapTransactionStatus("deny")).toBe("failed");
    expect(mapTransactionStatus("failure")).toBe("failed");
    expect(mapTransactionStatus("cancel")).toBe("cancelled");
    expect(mapTransactionStatus("expire")).toBe("expired");
  });

  it("ignores refund and unknown statuses in this ticket flow", () => {
    expect(mapTransactionStatus("refund")).toBe("ignored");
    expect(mapTransactionStatus("partial_refund")).toBe("ignored");
    expect(mapTransactionStatus("authorize")).toBe("ignored");
  });
});
