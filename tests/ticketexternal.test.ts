import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import RefreshTokenModel from "../src/models/refreshtoken.model.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketOrderModel from "../src/models/ticketorder.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const sampleExternalUser = {
  googleId: "ticket-external-google-id",
  email: "ticket-external-user@maxima.local",
  name: "Ticket External User",
  whatsapp: "081111222333",
};

const sampleTicketInput = {
  name: "External Ticket Holder",
  email: "holder@maxima.local",
  whatsapp: "081234567890",
};

const samplePanitiaUser = {
  nim: "ticket-external-panitia",
  name: "Ticket External Panitia",
  email: "ticket-external-panitia@maxima.local",
  password: "Password123!",
  divisi: "Navigator" as const,
  isVerified: true,
};

const sampleOtherExternalUser = {
  googleId: "ticket-external-other-google-id",
  email: "ticket-external-other@maxima.local",
  name: "Other External User",
  whatsapp: "082222333444",
};

const createExternalUser = async (): Promise<ExternalUserModel> => {
  return ExternalUserModel.create(sampleExternalUser);
};

const createPanitiaUser = async (): Promise<PanitiaUserModel> => {
  const existing = await PanitiaUserModel.findOne({
    where: { email: samplePanitiaUser.email },
  });

  return existing ?? PanitiaUserModel.create(samplePanitiaUser);
};

const panitiaAuthHeader = async (): Promise<{ Authorization: string }> => {
  await createPanitiaUser();
  const res = await request(app).post("/api/auth/login").send({
    email: samplePanitiaUser.email,
    password: samplePanitiaUser.password,
    role: "panitia",
    turnstileToken: "1x00000000000000000000AA",
  });

  return { Authorization: `Bearer ${res.body.accessToken}` };
};

const externalAuthHeader = async (): Promise<{ Authorization: string }> => {
  await ExternalUserModel.create(sampleOtherExternalUser);
  const res = await request(app)
    .post("/api/auth/google")
    .send({
      credential: JSON.stringify(sampleOtherExternalUser),
      turnstileToken: "1x00000000000000000000AA",
    });

  return { Authorization: `Bearer ${res.body.accessToken}` };
};

const createManualTicket = async (
  externalUserId: string,
): Promise<request.Response> =>
  request(app)
    .post("/api/tickets/external")
    .set(await panitiaAuthHeader())
    .send({ ...sampleTicketInput, externalUserId });

describe("External Ticket API", () => {
  beforeEach(async () => {
    await RefreshTokenModel.destroy({ truncate: true });
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketOrderModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates an external ticket", async () => {
    const externalUser = await createExternalUser();

    const res = await createManualTicket(externalUser.id);

    expect(res.status).toBe(201);
    expect(res.body.externalUserId).toBe(externalUser.id);
    expect(res.body.name).toBe(sampleTicketInput.name);
    expect(res.body.paidAt).toBeNull();
    expect(res.body.checkedInAt).toBeNull();
  });

  it("rejects invalid email", async () => {
    const externalUser = await createExternalUser();

    const res = await request(app)
      .post("/api/tickets/external")
      .set(await panitiaAuthHeader())
      .send({
        ...sampleTicketInput,
        externalUserId: externalUser.id,
        email: "not-an-email",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/valid email/);
  });

  it("requires a panitia token to create an external ticket manually", async () => {
    const externalUser = await createExternalUser();

    const unauthenticated = await request(app)
      .post("/api/tickets/external")
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    expect(unauthenticated.status).toBe(401);

    const wrongRole = await request(app)
      .post("/api/tickets/external")
      .set(await externalAuthHeader())
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    expect(wrongRole.status).toBe(403);
  });

  it("requires a panitia token for manual payment, check-in, and delete", async () => {
    const externalUser = await createExternalUser();
    const created = await createManualTicket(externalUser.id);

    const manualPaymentNoToken = await request(app).patch(
      `/api/tickets/external/${created.body.id}/manual-payment`,
    );
    expect(manualPaymentNoToken.status).toBe(401);

    const manualCheckInWrongRole = await request(app)
      .patch(`/api/tickets/external/${created.body.id}/manual-check-in`)
      .set(await externalAuthHeader());
    expect(manualCheckInWrongRole.status).toBe(403);

    const deleteNoToken = await request(app).delete(
      `/api/tickets/external/${created.body.id}`,
    );
    expect(deleteNoToken.status).toBe(401);
  });

  it("lists external tickets with external user data", async () => {
    const externalUser = await createExternalUser();

    await createManualTicket(externalUser.id);

    const res = await request(app)
      .get("/api/tickets/external")
      .set(await panitiaAuthHeader());

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].externalUser.id).toBe(externalUser.id);
  });

  it("blocks external users from staff ticket listings and lookups", async () => {
    const externalUser = await createExternalUser();
    const created = await createManualTicket(externalUser.id);
    const authHeader = await externalAuthHeader();

    const [list, get] = await Promise.all([
      request(app).get("/api/tickets/external").set(authHeader),
      request(app)
        .get(`/api/tickets/external/${created.body.id}`)
        .set(authHeader),
    ]);

    expect(list.status).toBe(403);
    expect(get.status).toBe(403);
  });

  it("blocks non-approved panitia divisions from staff ticket data", async () => {
    const restrictedPanitia = await PanitiaUserModel.create({
      nim: "ticket-external-restricted-panitia",
      name: "Restricted Panitia",
      email: "ticket-external-restricted-panitia@maxima.local",
      password: "Password123!",
      divisi: "Coffer",
      isVerified: true,
    });
    const token = signAccessToken({
      sub: restrictedPanitia.id,
      role: "panitia",
      email: restrictedPanitia.email,
    });

    const res = await request(app)
      .get("/api/tickets/external")
      .set({ Authorization: `Bearer ${token}` });

    expect(res.status).toBe(403);
  });

  it("lists only tickets owned by the authenticated external user", async () => {
    const authHeader = await externalAuthHeader();
    const owner = await ExternalUserModel.findOne({
      where: { googleId: sampleOtherExternalUser.googleId },
    });
    if (!owner) throw new Error("External ticket owner was not created.");
    const anotherOwner = await createExternalUser();
    await createManualTicket(owner.id);
    await createManualTicket(anotherOwner.id);

    const res = await request(app)
      .get("/api/tickets/external/me")
      .set(authHeader);

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].externalUserId).toBe(owner.id);
  });

  it("requires external authentication to list my tickets", async () => {
    const res = await request(app).get("/api/tickets/external/me");
    expect(res.status).toBe(401);
  });

  it("gets an external ticket by id", async () => {
    const externalUser = await createExternalUser();
    const created = await createManualTicket(externalUser.id);

    const res = await request(app)
      .get(`/api/tickets/external/${created.body.id}`)
      .set(await panitiaAuthHeader());

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(created.body.id);
    expect(res.body.externalUser.id).toBe(externalUser.id);
  });

  it("manual payment sets paidAt", async () => {
    const externalUser = await createExternalUser();
    const created = await createManualTicket(externalUser.id);

    const res = await request(app)
      .patch(`/api/tickets/external/${created.body.id}/manual-payment`)
      .set(await panitiaAuthHeader());

    expect(res.status).toBe(200);
    expect(res.body.paidAt).toEqual(expect.any(String));
    expect(res.body.externalUser.id).toBe(externalUser.id);
  });

  it("manual check-in sets checkedInAt", async () => {
    const externalUser = await createExternalUser();
    const created = await createManualTicket(externalUser.id);

    const res = await request(app)
      .patch(`/api/tickets/external/${created.body.id}/manual-check-in`)
      .set(await panitiaAuthHeader());

    expect(res.status).toBe(200);
    expect(res.body.checkedInAt).toEqual(expect.any(String));
    expect(res.body.externalUser.id).toBe(externalUser.id);
  });

  it("deletes an external ticket", async () => {
    const externalUser = await createExternalUser();
    const created = await createManualTicket(externalUser.id);

    const res = await request(app)
      .delete(`/api/tickets/external/${created.body.id}`)
      .set(await panitiaAuthHeader());

    expect(res.status).toBe(204);
  });

  it("returns 404 for a non-existent external ticket", async () => {
    const res = await request(app)
      .get("/api/tickets/external/00000000-0000-0000-0000-000000000000")
      .set(await panitiaAuthHeader());

    expect(res.status).toBe(404);
  });
});
