import { createHash, timingSafeEqual } from "crypto";

interface MidtransSignatureBaseInput {
  order_id: string;
  status_code: string;
  gross_amount: string;
}

interface MidtransSignatureVerifyInput extends MidtransSignatureBaseInput {
  signature_key: string;
}

const createNotificationSignature = (
  input: MidtransSignatureBaseInput,
  serverKey: string,
): string =>
  createHash("sha512")
    .update(
      `${input.order_id}${input.status_code}${input.gross_amount}${serverKey}`,
    )
    .digest("hex");

const verifyNotificationSignature = (
  input: MidtransSignatureVerifyInput,
  serverKey: string,
): boolean => {
  const expected = createNotificationSignature(input, serverKey);

  try {
    const actualBuffer = Buffer.from(input.signature_key, "hex");
    const expectedBuffer = Buffer.from(expected, "hex");
    return (
      actualBuffer.length === expectedBuffer.length &&
      timingSafeEqual(actualBuffer, expectedBuffer)
    );
  } catch {
    return false;
  }
};

export { createNotificationSignature, verifyNotificationSignature };
export type { MidtransSignatureBaseInput, MidtransSignatureVerifyInput };
