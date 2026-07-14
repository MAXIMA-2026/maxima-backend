import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketOrderModel from "../src/models/ticketorder.model.js";

const sampleInput = {
  googleId: "123456789012345",
  email: "naomi@external.local",
  name: "Naomi Leandru",
  whatsapp: "081234567890",
};

describe("External User API", () => {
  beforeEach(async () => {
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketOrderModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates an external user", async () => {
    const res = await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify(sampleInput),
        whatsapp: sampleInput.whatsapp,
      });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Naomi Leandru");
    expect(res.body.whatsapp).toBe(sampleInput.whatsapp);
  });

  it("rejects missing Google credential", async () => {
    const res = await request(app)
      .post("/api/externalusers")
      .send({ email: "x@x.com", name: "X", whatsapp: "081234567890" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Google credential is required/);
  });

  it("rejects duplicate googleId", async () => {
    await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify(sampleInput),
        whatsapp: sampleInput.whatsapp,
      });

    const res = await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify({
          ...sampleInput,
          email: "other@external.local",
        }),
        whatsapp: sampleInput.whatsapp,
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Google ID is already registered/);
  });

  it("lists external users", async () => {
    await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify(sampleInput),
        whatsapp: sampleInput.whatsapp,
      });

    const res = await request(app).get("/api/externalusers");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it("gets an external user by id", async () => {
    const created = await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify(sampleInput),
        whatsapp: sampleInput.whatsapp,
      });

    const res = await request(app).get(`/api/externalusers/${created.body.id}`);

    expect(res.status).toBe(200);
    expect(res.body.googleId).toBe(sampleInput.googleId);
  });

  it("returns 404 for a non-existent id", async () => {
    const res = await request(app).get(
      "/api/externalusers/00000000-0000-0000-0000-000000000000",
    );

    expect(res.status).toBe(404);
  });

  it("updates an external user", async () => {
    const created = await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify(sampleInput),
        whatsapp: sampleInput.whatsapp,
      });

    const res = await request(app)
      .patch(`/api/externalusers/${created.body.id}`)
      .send({ whatsapp: "089876543210" });

    expect(res.status).toBe(200);
    expect(res.body.whatsapp).toBe("089876543210");
  });

  it("deletes an external user", async () => {
    const created = await request(app)
      .post("/api/externalusers")
      .send({
        credential: JSON.stringify(sampleInput),
        whatsapp: sampleInput.whatsapp,
      });

    const res = await request(app).delete(
      `/api/externalusers/${created.body.id}`,
    );

    expect(res.status).toBe(200);
    expect(res.body.message).toBe(
      "External user Naomi Leandru successfully deleted.",
    );
  });

  it("returns 404 when deleting a non-existent id", async () => {
    const res = await request(app).delete(
      "/api/externalusers/00000000-0000-0000-0000-000000000000",
    );

    expect(res.status).toBe(404);
  });
});
