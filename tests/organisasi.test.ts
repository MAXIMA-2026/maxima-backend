import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import OrganisasiModel from "../src/models/organisasi.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const sampleInput = {
  namaOrganisasi: "BEM FE",
};

describe("Organisasi API", () => {
  let authHeader: { Authorization: string };

  beforeEach(async () => {
    await OrganisasiModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
    const panitia = await PanitiaUserModel.create({
      nim: "organisasi-admin",
      name: "Organisasi Admin",
      email: "organisasi-admin@test.com",
      password: "Password123!",
      divisi: "Dockmaster",
      isVerified: true,
    });
    authHeader = {
      Authorization: `Bearer ${signAccessToken({
        sub: panitia.id,
        role: "panitia",
        email: panitia.email,
      })}`,
    };
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates an organisasi", async () => {
    const res = await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    expect(res.status).toBe(201);
    expect(res.body.namaOrganisasi).toBe("BEM FE");
  });

  it("rejects missing namaOrganisasi", async () => {
    const res = await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Nama organisasi is required/);
  });

  it("rejects duplicate namaOrganisasi", async () => {
    await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    const res = await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/already registered/);
  });

  it("lists organisasi", async () => {
    await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    const res = await request(app).get("/api/organisasi").set(authHeader);

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it("gets an organisasi by id", async () => {
    const created = await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    const res = await request(app)
      .get(`/api/organisasi/${created.body.id}`)
      .set(authHeader);

    expect(res.status).toBe(200);
    expect(res.body.namaOrganisasi).toBe(sampleInput.namaOrganisasi);
  });

  it("returns 404 for a non-existent id", async () => {
    const res = await request(app)
      .get("/api/organisasi/999999")
      .set(authHeader);

    expect(res.status).toBe(404);
  });

  it("updates an organisasi", async () => {
    const created = await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    const res = await request(app)
      .patch(`/api/organisasi/${created.body.id}`)
      .set(authHeader)
      .send({ namaOrganisasi: "BEM FT" });

    expect(res.status).toBe(200);
    expect(res.body.namaOrganisasi).toBe("BEM FT");
  });

  it("deletes an organisasi", async () => {
    const created = await request(app)
      .post("/api/organisasi")
      .set(authHeader)
      .send(sampleInput);

    const res = await request(app)
      .delete(`/api/organisasi/${created.body.id}`)
      .set(authHeader);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Organisasi BEM FE successfully deleted.");
  });

  it("returns 404 when deleting a non-existent id", async () => {
    const res = await request(app)
      .delete("/api/organisasi/999999")
      .set(authHeader);

    expect(res.status).toBe(404);
  });
});
