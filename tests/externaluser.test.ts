import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import RefreshTokenModel from "../src/models/refreshtoken.model.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketOrderModel from "../src/models/ticketorder.model.js";

const sampleExternalUser = {
  googleId: "123456789012345",
  email: "naomi@external.local",
  name: "Naomi Leandru",
  whatsapp: "081234567890",
};

const panitia = {
  nim: "external-admin-1",
  name: "External Admin",
  email: "external-admin@example.com",
  password: "Password123!",
  divisi: "Admiral" as const,
  isVerified: true,
};

const getPanitiaAuthHeader = async () => {
  const res = await request(app).post("/api/auth/login").send({
    email: panitia.email,
    password: panitia.password,
    role: "panitia",
  });
  return { Authorization: `Bearer ${res.body.accessToken as string}` };
};

describe("External User administration API", () => {
  beforeEach(async () => {
    await RefreshTokenModel.destroy({ truncate: true });
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketOrderModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true });
    await PanitiaUserModel.create(panitia);
    await ExternalUserModel.create(sampleExternalUser);
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("removes the legacy external-user registration endpoint", async () => {
    const authHeader = await getPanitiaAuthHeader();
    const res = await request(app)
      .post("/api/externalusers")
      .set(authHeader)
      .send(sampleExternalUser);

    expect(res.status).toBe(404);
  });

  it("rejects anonymous administration requests", async () => {
    const listRes = await request(app).get("/api/externalusers");
    const patchRes = await request(app)
      .patch("/api/externalusers/00000000-0000-0000-0000-000000000000")
      .send({ whatsapp: "081234567890" });

    expect(listRes.status).toBe(401);
    expect(patchRes.status).toBe(401);
  });

  it("rejects external users from administration routes", async () => {
    const loginRes = await request(app)
      .post("/api/auth/google")
      .send({ credential: JSON.stringify(sampleExternalUser) });
    const res = await request(app)
      .get("/api/externalusers")
      .set("Authorization", `Bearer ${loginRes.body.accessToken as string}`);

    expect(res.status).toBe(403);
  });

  it("allows panitia to list and read external users", async () => {
    const authHeader = await getPanitiaAuthHeader();
    const user = await ExternalUserModel.findOne({
      where: { googleId: sampleExternalUser.googleId },
    });

    const listRes = await request(app)
      .get("/api/externalusers")
      .set(authHeader);
    const getRes = await request(app)
      .get(`/api/externalusers/${user?.id}`)
      .set(authHeader);

    expect(listRes.status).toBe(200);
    expect(listRes.body).toHaveLength(1);
    expect(getRes.status).toBe(200);
    expect(getRes.body.googleId).toBe(sampleExternalUser.googleId);
  });

  it("allows panitia to update and delete an external user", async () => {
    const authHeader = await getPanitiaAuthHeader();
    const user = await ExternalUserModel.findOne({
      where: { googleId: sampleExternalUser.googleId },
    });

    const patchRes = await request(app)
      .patch(`/api/externalusers/${user?.id}`)
      .set(authHeader)
      .send({ whatsapp: "089876543210" });
    const deleteRes = await request(app)
      .delete(`/api/externalusers/${user?.id}`)
      .set(authHeader);

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.whatsapp).toBe("089876543210");
    expect(deleteRes.status).toBe(200);
  });
});
