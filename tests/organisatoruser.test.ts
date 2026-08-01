import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import OrganisasiModel from "../src/models/organisasi.model.js";
import OrganisatorUserModel from "../src/models/organisatoruser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const sampleOrganisasi = { namaOrganisasi: "BEM FE" };

import MailJobEventModel from "../src/models/mailjobevent.model.js";
import MailJobModel from "../src/models/mailjob.model.js";

const sampleInput = {
  nim: "00000113941",
  email: "organisator@umn.ac.id",
  name: "Naomi Leandru",
  namaOrganisasi: sampleOrganisasi.namaOrganisasi,
  password: "supersecret123",
  turnstileToken: "1x00000000000000000000AA",
};

let token: string;

const auth = () => ({ Authorization: `Bearer ${token}` });

describe("Organisator User API", () => {
  beforeEach(async () => {
    await MailJobEventModel.destroy({ truncate: true, cascade: true });
    await MailJobModel.destroy({ truncate: true, cascade: true });
    await OrganisatorUserModel.destroy({ truncate: true });
    await OrganisasiModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
    const panitia = await PanitiaUserModel.create({
      nim: "organisator-admin",
      name: "Organisator Admin",
      email: "organisator-admin@test.com",
      password: "Password123!",
      divisi: "Dockmaster",
      isVerified: true,
    });
    token = signAccessToken({
      sub: panitia.id,
      role: "panitia",
      email: panitia.email,
    });
    await request(app)
      .post("/api/organisasi")
      .set(auth())
      .send(sampleOrganisasi);
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates an organisator user", async () => {
    const res = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Naomi Leandru");
    expect(res.body.namaOrganisasi).toBe(sampleOrganisasi.namaOrganisasi);
    expect(res.body.isVerified).toBe(false);
    expect(res.body.password).toBeUndefined();
  });

  it("hashes the password before storing it", async () => {
    const created = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const stored = await OrganisatorUserModel.findByPk(created.body.id);
    expect(stored?.password).not.toBe(sampleInput.password);
  });

  it("rejects missing nim", async () => {
    const res = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send({
        email: "x@x.com",
        name: "X",
        namaOrganisasi: "BEM FE",
        turnstileToken: "1x00000000000000000000AA",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/NIM is required/);
  });

  it("rejects a short password", async () => {
    const res = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send({ ...sampleInput, password: "short" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Password must be at least 8 characters/);
  });

  it("rejects an unknown namaOrganisasi", async () => {
    const res = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send({ ...sampleInput, namaOrganisasi: "Tidak Ada" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Nama organisasi not found/);
  });

  it("rejects duplicate nim", async () => {
    await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send({ ...sampleInput, email: "other@umn.ac.id" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/NIM is already registered/);
  });

  it("returns 401 when listing without a token", async () => {
    const res = await request(app).get("/api/organisatorusers");
    expect(res.status).toBe(401);
  });

  it("lists organisator users", async () => {
    await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app).get("/api/organisatorusers").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it("gets an organisator user by id", async () => {
    const created = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app)
      .get(`/api/organisatorusers/${created.body.id}`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.nim).toBe(sampleInput.nim);
  });

  it("returns 404 for a non-existent id", async () => {
    const res = await request(app)
      .get("/api/organisatorusers/00000000-0000-0000-0000-000000000000")
      .set(auth());

    expect(res.status).toBe(404);
  });

  it("updates an organisator user", async () => {
    const created = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app)
      .patch(`/api/organisatorusers/${created.body.id}`)
      .set(auth())
      .send({ isVerified: true });

    expect(res.status).toBe(200);
    expect(res.body.isVerified).toBe(true);
    expect(res.body.namaOrganisasi).toBe(sampleOrganisasi.namaOrganisasi);
  });

  it("allows panitia to verify an organisator user", async () => {
    const created = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app)
      .patch(`/api/organisatorusers/verify/${created.body.id}`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.isVerified).toBe(true);
    expect(res.body.acceptedAt).toBeTruthy();
  });

  it("moves an organisator user to a different organisasi", async () => {
    await request(app)
      .post("/api/organisasi")
      .set(auth())
      .send({ namaOrganisasi: "BEM FT" });

    const created = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app)
      .patch(`/api/organisatorusers/${created.body.id}`)
      .set(auth())
      .send({ namaOrganisasi: "BEM FT" });

    expect(res.status).toBe(200);
    expect(res.body.namaOrganisasi).toBe("BEM FT");
  });

  it("deletes an organisator user", async () => {
    const created = await request(app)
      .post("/api/organisatorusers")
      .set(auth())
      .send(sampleInput);

    const res = await request(app)
      .delete(`/api/organisatorusers/${created.body.id}`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.message).toBe(
      "Organisator user Naomi Leandru successfully deleted.",
    );
  });

  it("returns 404 when deleting a non-existent id", async () => {
    const res = await request(app)
      .delete("/api/organisatorusers/00000000-0000-0000-0000-000000000000")
      .set(auth());

    expect(res.status).toBe(404);
  });
});
