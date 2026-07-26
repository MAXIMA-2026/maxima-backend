import { describe, expect, it } from "vitest";
import { formatMidtransTimestamp } from "../src/modules/midtrans/midtrans.client.js";

describe("Midtrans client", () => {
  it("formats timestamps in the Asia/Jakarta time zone", () => {
    expect(formatMidtransTimestamp(new Date("2026-07-05T08:03:25Z"))).toBe(
      "2026-07-05 15:03:25 +0700",
    );
  });

  it("handles a Jakarta calendar-day boundary", () => {
    expect(formatMidtransTimestamp(new Date("2026-01-01T17:04:05Z"))).toBe(
      "2026-01-02 00:04:05 +0700",
    );
  });
});
