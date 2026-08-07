import request from "supertest";
import { randomUUID } from "crypto";
import { vi } from "vitest";

vi.mock("../src/modules/midtrans/midtrans.client.js", async () => {
  const actual = await vi.importActual<
    typeof import("../src/modules/midtrans/midtrans.client.js")
  >("../src/modules/midtrans/midtrans.client.js");

  return {
    ...actual,
    cancelTransaction: vi.fn(),
    createSnapTransaction: vi.fn(),
    getTransactionStatus: vi.fn(),
  };
});

import app from "../src/app.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import RefreshTokenModel from "../src/models/refreshtoken.model.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketOrderModel from "../src/models/ticketorder.model.js";
import { sequelize } from "../src/models/index.js";
import {
  cancelTransaction,
  createSnapTransaction,
  getTransactionStatus,
} from "../src/modules/midtrans/midtrans.client.js";

const mockedCreateSnapTransaction = vi.mocked(createSnapTransaction);
const mockedGetTransactionStatus = vi.mocked(getTransactionStatus);
const mockedCancelTransaction = vi.mocked(cancelTransaction);

const midtransTransactionNotFoundError = () =>
  Object.assign(new Error("Transaction doesn't exist."), {
    httpStatusCode: 404,
    ApiResponse: {
      status_code: "404",
      status_message: "Transaction doesn't exist.",
    },
  });

const externalUser = {
  googleId: "ticket-order-google-1",
  email: "buyer1@example.com",
  name: "Buyer One",
  whatsapp: "081111111111",
};

const otherExternalUser = {
  googleId: "ticket-order-google-2",
  email: "buyer2@example.com",
  name: "Buyer Two",
  whatsapp: "082222222222",
};

const panitiaUser = {
  nim: "999001",
  name: "Order Admin",
  email: "order-admin@example.com",
  password: "Password123!",
  divisi: "Coffer" as const,
  isVerified: true,
};

const createExternal = (input = externalUser) =>
  ExternalUserModel.create(input);

const createPanitia = () => PanitiaUserModel.create(panitiaUser);

const externalToken = async (
  googleId = externalUser.googleId,
): Promise<string> => {
  const user = await ExternalUserModel.findOne({ where: { googleId } });
  if (!user) {
    throw new Error(`External user ${googleId} was not found.`);
  }

  const res = await request(app)
    .post("/api/auth/google")
    .send({
      credential: JSON.stringify({
        googleId: user.googleId,
        email: user.email,
        name: user.name,
      }),
      turnstileToken: "1x00000000000000000000AA",
    });
  return res.body.accessToken;
};

const panitiaToken = async (): Promise<string> => {
  const res = await request(app).post("/api/auth/login").send({
    email: panitiaUser.email,
    password: panitiaUser.password,
    role: "panitia",
    turnstileToken: "1x00000000000000000000AA",
  });
  return res.body.accessToken;
};

const createSeedOrder = async (
  externalUserId: string,
  status: TicketOrderModel["status"] = "awaiting_payment",
  createdAt = new Date(),
  referralCode: string | null = null,
) => {
  const id = randomUUID();
  return TicketOrderModel.create({
    id,
    externalUserId,
    quantity: 2,
    unitPriceIdr: 60000,
    grossAmountIdr: 120000,
    referralCode,
    midtransOrderId: `EXT-${id}`,
    status,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    snapToken: "snap-token",
    snapRedirectUrl: "https://snap.example/redirect",
    createdAt,
  });
};

describe("Ticket Order API", () => {
  beforeEach(async () => {
    process.env.TICKET_EXTERNAL_PRICE_IDR = "60000";
    process.env.TICKET_EXTERNAL_MAX_QUANTITY = "5";
    process.env.PAYMENT_EXPIRY_MINUTES = "15";
    process.env.MIDTRANS_SERVER_KEY = "SB-Mid-server-test";
    process.env.MIDTRANS_CLIENT_KEY = "SB-Mid-client-test";
    process.env.MIDTRANS_IS_PRODUCTION = "false";

    mockedCreateSnapTransaction.mockReset();
    mockedGetTransactionStatus.mockReset();
    mockedCancelTransaction.mockReset();
    mockedCreateSnapTransaction.mockResolvedValue({
      token: "snap-token",
      redirect_url: "https://snap.example/redirect",
    });

    await RefreshTokenModel.destroy({ truncate: true });
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketOrderModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });

    await createExternal();
    await createExternal(otherExternalUser);
    await createPanitia();
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("returns 401 when creating an order without authentication", async () => {
    const res = await request(app)
      .post("/api/tickets/external/orders")
      .send({ quantity: 1 });

    expect(res.status).toBe(401);
  });

  it("creates a Snap-backed order without creating tickets yet", async () => {
    const token = await externalToken();

    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({ quantity: 2 });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe("awaiting_payment");
    expect(res.body.quantity).toBe(2);
    expect(res.body.grossAmountIdr).toBe(120000);
    expect(res.body.snapToken).toBe("snap-token");
    expect(await TicketExternal.count()).toBe(0);
    expect(mockedCreateSnapTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        transaction_details: expect.objectContaining({
          gross_amount: 120000,
        }),
      }),
    );
  });

  it("stores a valid normalized referral code on a new order", async () => {
    const panitia = await PanitiaUserModel.findOne({
      where: { email: panitiaUser.email },
    });

    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({
        quantity: 2,
        referralCode: `  ${panitia!.referralCode.toUpperCase()}  `,
      });

    expect(res.status).toBe(201);
    expect(res.body.referralCode).toBe(panitia!.referralCode);
    const order = await TicketOrderModel.findByPk(res.body.id);
    expect(order?.referralCode).toBe(panitia!.referralCode);
  });

  it("rejects an invalid referral code with a clear message", async () => {
    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1, referralCode: "not-a-real-code" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/referral code was not found/i);
    expect(await TicketOrderModel.count()).toBe(0);
    expect(mockedCreateSnapTransaction).not.toHaveBeenCalled();
  });

  it("allows an omitted or blank referral code", async () => {
    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1, referralCode: "   " });

    expect(res.status).toBe(201);
    expect(res.body.referralCode).toBeNull();
  });

  it("prevents a second active order for the same external user", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);

    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1 });

    expect(res.status).toBe(409);
    expect(res.body.order.id).toBe(activeOrder.id);
    expect(await TicketOrderModel.count()).toBe(1);
    expect(mockedCreateSnapTransaction).not.toHaveBeenCalled();
  });

  it("cancels an active Midtrans transaction before creating its replacement", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);
    mockedCancelTransaction.mockResolvedValue({
      transaction_status: "cancel",
      payment_type: "qris",
    });

    const res = await request(app)
      .post(`/api/tickets/external/orders/${activeOrder.id}/cancel-and-replace`)
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 3 });

    expect(res.status).toBe(201);
    expect(res.body.id).not.toBe(activeOrder.id);
    expect(res.body.quantity).toBe(3);
    expect(res.body.status).toBe("awaiting_payment");
    await activeOrder.reload();
    expect(activeOrder.status).toBe("cancelled");
    expect(activeOrder.transactionStatus).toBe("cancel");
    expect(await TicketOrderModel.count()).toBe(2);
  });

  it("cancels an active Midtrans transaction without creating a replacement", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);
    mockedCancelTransaction.mockResolvedValue({
      transaction_status: "cancel",
      payment_type: "qris",
    });

    const res = await request(app)
      .post(`/api/tickets/external/orders/${activeOrder.id}/cancel`)
      .set("Authorization", `Bearer ${await externalToken()}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(activeOrder.id);
    expect(res.body.status).toBe("cancelled");
    await activeOrder.reload();
    expect(activeOrder.status).toBe("cancelled");
    expect(await TicketOrderModel.count()).toBe(1);
  });

  it("validates a replacement referral code before cancelling the active payment", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);

    const res = await request(app)
      .post(`/api/tickets/external/orders/${activeOrder.id}/cancel-and-replace`)
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1, referralCode: "invalid-code" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/referral code was not found/i);
    expect(mockedCancelTransaction).not.toHaveBeenCalled();
    await activeOrder.reload();
    expect(activeOrder.status).toBe("awaiting_payment");
  });

  it("materializes tickets instead of replacing an order paid during cancellation", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);
    mockedCancelTransaction.mockRejectedValue(new Error("already settled"));
    mockedGetTransactionStatus.mockResolvedValue({
      transaction_status: "settlement",
      payment_type: "qris",
    });

    const res = await request(app)
      .post(`/api/tickets/external/orders/${activeOrder.id}/cancel-and-replace`)
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1 });

    expect(res.status).toBe(409);
    expect(res.body.order.status).toBe("paid");
    expect(await TicketOrderModel.count()).toBe(1);
    expect(
      await TicketExternal.count({ where: { ticketOrderId: activeOrder.id } }),
    ).toBe(2);
  });

  it("does not replace an order when Midtrans cannot confirm cancellation", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);
    mockedCancelTransaction.mockRejectedValue(
      new Error("provider unavailable"),
    );
    mockedGetTransactionStatus.mockResolvedValue({
      transaction_status: "pending",
      payment_type: "qris",
    });

    const res = await request(app)
      .post(`/api/tickets/external/orders/${activeOrder.id}/cancel-and-replace`)
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1 });

    expect(res.status).toBe(502);
    expect(res.body.message).toMatch(/could not be safely cancelled/i);
    expect(await TicketOrderModel.count()).toBe(1);
    await activeOrder.reload();
    expect(activeOrder.status).toBe("awaiting_payment");
    expect(mockedCreateSnapTransaction).not.toHaveBeenCalled();
  });

  it("replaces a Snap order that never activated a Midtrans transaction", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const activeOrder = await createSeedOrder(buyer!.id);
    mockedCancelTransaction.mockRejectedValue(
      midtransTransactionNotFoundError(),
    );
    mockedGetTransactionStatus.mockRejectedValue(
      midtransTransactionNotFoundError(),
    );

    const res = await request(app)
      .post(`/api/tickets/external/orders/${activeOrder.id}/cancel-and-replace`)
      .set("Authorization", `Bearer ${await externalToken()}`)
      .send({ quantity: 1 });

    expect(res.status).toBe(201);
    expect(res.body.id).not.toBe(activeOrder.id);
    expect(res.body.status).toBe("awaiting_payment");
    await activeOrder.reload();
    expect(activeOrder.status).toBe("cancelled");
    expect(activeOrder.transactionStatus).toBe("not_activated");
    expect(activeOrder.snapToken).toBeNull();
    expect(activeOrder.snapRedirectUrl).toBeNull();
    expect(await TicketOrderModel.count()).toBe(2);
  });

  it("rejects quantity above the configured max", async () => {
    const token = await externalToken();

    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({ quantity: 6 });

    expect(res.status).toBe(400);
  });

  it("marks the audit order failed when Snap creation fails", async () => {
    mockedCreateSnapTransaction.mockRejectedValueOnce(
      new Error("Midtrans unavailable"),
    );
    const token = await externalToken();

    const res = await request(app)
      .post("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({ quantity: 1 });

    expect(res.status).toBe(502);
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const order = await TicketOrderModel.findOne({
      where: { externalUserId: buyer!.id },
    });
    expect(order?.status).toBe("failed");
    expect(await TicketExternal.count()).toBe(0);
  });

  it("allows only the owning external user or panitia to read an order", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const order = await createSeedOrder(buyer!.id);

    const ownerRes = await request(app)
      .get(`/api/tickets/external/orders/${order.id}`)
      .set("Authorization", `Bearer ${await externalToken()}`);
    expect(ownerRes.status).toBe(200);

    const otherRes = await request(app)
      .get(`/api/tickets/external/orders/${order.id}`)
      .set(
        "Authorization",
        `Bearer ${await externalToken(otherExternalUser.googleId)}`,
      );
    expect(otherRes.status).toBe(403);

    const panitiaRes = await request(app)
      .get(`/api/tickets/external/orders/${order.id}`)
      .set("Authorization", `Bearer ${await panitiaToken()}`);
    expect(panitiaRes.status).toBe(200);
  });

  it("lists only the authenticated external user's orders with pagination", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const otherBuyer = await ExternalUserModel.findOne({
      where: { email: otherExternalUser.email },
    });
    const oldest = await createSeedOrder(
      buyer!.id,
      "awaiting_payment",
      new Date("2026-01-01T00:00:00Z"),
    );
    const middle = await createSeedOrder(
      buyer!.id,
      "awaiting_payment",
      new Date("2026-01-02T00:00:00Z"),
    );
    const newest = await createSeedOrder(
      buyer!.id,
      "awaiting_payment",
      new Date("2026-01-03T00:00:00Z"),
    );
    await createSeedOrder(
      otherBuyer!.id,
      "awaiting_payment",
      new Date("2026-01-04T00:00:00Z"),
    );
    const token = await externalToken();

    const firstPage = await request(app)
      .get("/api/tickets/external/orders?page=1&limit=2")
      .set("Authorization", `Bearer ${token}`);

    expect(firstPage.status).toBe(200);
    expect(
      firstPage.body.data.map((order: { id: string }) => order.id),
    ).toEqual([newest.id, middle.id]);
    expect(firstPage.body.pagination).toEqual({
      page: 1,
      limit: 2,
      total: 3,
      totalPages: 2,
    });

    const secondPage = await request(app)
      .get("/api/tickets/external/orders?page=2&limit=2")
      .set("Authorization", `Bearer ${token}`);

    expect(secondPage.status).toBe(200);
    expect(
      secondPage.body.data.map((order: { id: string }) => order.id),
    ).toEqual([oldest.id]);
  });

  it("requires external-user authentication when listing orders", async () => {
    const unauthenticated = await request(app).get(
      "/api/tickets/external/orders",
    );
    expect(unauthenticated.status).toBe(401);

    const panitia = await request(app)
      .get("/api/tickets/external/orders")
      .set("Authorization", `Bearer ${await panitiaToken()}`);
    expect(panitia.status).toBe(403);
  });

  it("applies lazy local expiry when reading an expired open order", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const order = await createSeedOrder(buyer!.id);
    await order.update({ expiresAt: new Date(Date.now() - 60 * 1000) });

    const res = await request(app)
      .get(`/api/tickets/external/orders/${order.id}`)
      .set("Authorization", `Bearer ${await externalToken()}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("expired");
    expect(await TicketExternal.count()).toBe(0);
  });

  it("requires panitia for single and bulk resync", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const order = await createSeedOrder(buyer!.id);
    const token = await externalToken();

    const single = await request(app)
      .post(`/api/tickets/external/orders/${order.id}/resync`)
      .set("Authorization", `Bearer ${token}`);
    expect(single.status).toBe(403);

    const bulk = await request(app)
      .post("/api/tickets/external/orders/resync")
      .set("Authorization", `Bearer ${token}`);
    expect(bulk.status).toBe(403);
  });

  it("single resync marks paid and materializes tickets", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const order = await createSeedOrder(buyer!.id);
    mockedGetTransactionStatus.mockResolvedValue({
      transaction_status: "settlement",
      payment_type: "bank_transfer",
    });

    const res = await request(app)
      .post(`/api/tickets/external/orders/${order.id}/resync`)
      .set("Authorization", `Bearer ${await panitiaToken()}`);

    expect(res.status).toBe(200);
    expect(res.body.previousStatus).toBe("awaiting_payment");
    expect(res.body.newStatus).toBe("paid");
    expect(
      await TicketExternal.count({ where: { ticketOrderId: order.id } }),
    ).toBe(2);
  });

  it("counts ticket quantities only after referred orders become paid", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const panitia = await PanitiaUserModel.findOne({
      where: { email: panitiaUser.email },
    });
    const settlingOrder = await createSeedOrder(
      buyer!.id,
      "awaiting_payment",
      new Date(),
      panitia!.referralCode,
    );
    await createSeedOrder(
      buyer!.id,
      "failed",
      new Date(),
      panitia!.referralCode,
    );

    mockedGetTransactionStatus.mockResolvedValue({
      transaction_status: "settlement",
      payment_type: "qris",
    });
    const settled = await request(app)
      .post(`/api/tickets/external/orders/${settlingOrder.id}/resync`)
      .set("Authorization", `Bearer ${await panitiaToken()}`);
    expect(settled.body.newStatus).toBe("paid");

    const list = await request(app)
      .get("/api/panitiausers")
      .set("Authorization", `Bearer ${await panitiaToken()}`);
    const result = list.body.find(
      (user: { id: string }) => user.id === panitia!.id,
    );
    expect(result.soldTicketsCount).toBe(2);
  });

  it("bulk resync only processes open orders and keeps partial progress", async () => {
    const buyer = await ExternalUserModel.findOne({
      where: { email: externalUser.email },
    });
    const paidOrder = await createSeedOrder(buyer!.id, "paid");
    const openOrder = await createSeedOrder(buyer!.id, "awaiting_payment");
    const failingOrder = await createSeedOrder(buyer!.id, "pending");

    mockedGetTransactionStatus
      .mockResolvedValueOnce({
        transaction_status: "settlement",
        payment_type: "bank_transfer",
      })
      .mockRejectedValueOnce(new Error("provider unavailable"));

    const res = await request(app)
      .post("/api/tickets/external/orders/resync")
      .set("Authorization", `Bearer ${await panitiaToken()}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(mockedGetTransactionStatus).not.toHaveBeenCalledWith(
      paidOrder.midtransOrderId,
    );
    expect(
      res.body.find((row: { id: string }) => row.id === openOrder.id).newStatus,
    ).toBe("paid");
    expect(
      res.body.find((row: { id: string }) => row.id === failingOrder.id).error,
    ).toBe("provider unavailable");
  });
});
