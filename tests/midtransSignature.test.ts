import { createHash } from "crypto";
import {
  createNotificationSignature,
  verifyNotificationSignature,
} from "../src/modules/midtrans/midtrans.signature.js";

describe("Midtrans notification signature", () => {
  const serverKey = "SB-Mid-server-test";
  const input = {
    order_id: "EXT-order-123",
    status_code: "200",
    gross_amount: "120000.00",
  };

  it("creates the SHA512 signature from raw provider strings", () => {
    const expected = createHash("sha512")
      .update(
        `${input.order_id}${input.status_code}${input.gross_amount}${serverKey}`,
      )
      .digest("hex");

    expect(createNotificationSignature(input, serverKey)).toBe(expected);
  });

  it("verifies a matching signature", () => {
    const signature = createNotificationSignature(input, serverKey);

    expect(
      verifyNotificationSignature(
        { ...input, signature_key: signature },
        serverKey,
      ),
    ).toBe(true);
  });

  it("rejects a tampered signature", () => {
    const signature = createNotificationSignature(input, serverKey);

    expect(
      verifyNotificationSignature(
        { ...input, gross_amount: "120000", signature_key: signature },
        serverKey,
      ),
    ).toBe(false);
  });
});
