import request from "supertest";
import { randomUUID } from "crypto";
import app from "../src/app.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketOrderModel from "../src/models/ticketorder.model.js";
import { sequelize } from "../src/models/index.js";
import { createNotificationSignature } from "../src/modules/midtrans/midtrans.signature.js";

describe("Midtrans webhook", () => {
  const serverKey = "SB-Mid-server-test";
  const externalUser = {
    googleId: "webhook-google-id",
    email: "webhook-buyer@example.com",
    name: "Webhook Buyer",
    whatsapp: "081999888777",
  };
  let order: TicketOrderModel;

  beforeEach(async () => {
    process.env.MIDTRANS_SERVER_KEY = serverKey;
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketOrderModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });

    const buyer = await ExternalUserModel.create(externalUser);
    const id = randomUUID();
    order = await TicketOrderModel.create({
      id,
      externalUserId: buyer.id,
      quantity: 2,
      unitPriceIdr: 60000,
      grossAmountIdr: 120000,
      midtransOrderId: `EXT-${id}`,
      status: "awaiting_payment",
      snapToken: "snap-token",
      snapRedirectUrl: "https://snap.example/redirect",
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  const signedPayload = (overrides: Record<string, string> = {}) => {
    const base = {
      order_id: order.midtransOrderId,
      status_code: "200",
      gross_amount: "120000.00",
      transaction_status: "settlement",
      payment_type: "bank_transfer",
      ...overrides,
    };
    const signature_key = createNotificationSignature(base, serverKey);
    return { ...base, signature_key };
  };

  it("applies a valid settlement notification exactly once", async () => {
    const res = await request(app)
      .post("/api/maxima-midtrans/status")
      .send(signedPayload());

    expect(res.status).toBe(200);
    expect(res.body.paymentResult).toBe("paid");
    expect(
      await TicketExternal.count({ where: { ticketOrderId: order.id } }),
    ).toBe(2);

    const replay = await request(app)
      .post("/api/maxima-midtrans/status")
      .send(signedPayload());

    expect(replay.status).toBe(200);
    expect(
      await TicketExternal.count({ where: { ticketOrderId: order.id } }),
    ).toBe(2);
  });

  it("rejects an invalid signature", async () => {
    const res = await request(app)
      .post("/api/maxima-midtrans/status")
      .send({ ...signedPayload(), signature_key: "bad-signature" });

    expect(res.status).toBe(401);
    expect(
      await TicketExternal.count({ where: { ticketOrderId: order.id } }),
    ).toBe(0);
  });

  it("returns 200 for an unknown signed order id", async () => {
    const res = await request(app)
      .post("/api/maxima-midtrans/status")
      .send(signedPayload({ order_id: "EXT-unknown-order" }));

    expect(res.status).toBe(200);
    expect(await TicketExternal.count()).toBe(0);
  });
});
