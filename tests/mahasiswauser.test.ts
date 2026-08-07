import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";
import TicketInternal from "../src/models/ticketinternal.model.js";

import MailJobEventModel from "../src/models/mailjobevent.model.js";
import MailJobModel from "../src/models/mailjob.model.js";

const sampleInput = {
  nim: "00000165967",
  email: "suta@student.umn.ac.id",
  name: "Suta Viriya Ferdinand Oey",
  angkatan: 2026,
  prodi: "AI",
  whatsapp: "085334779428",
  lineId: "naos",
  password: "supersecret123",
  turnstileToken: "1x00000000000000000000AA",
};

const token = signAccessToken({
  sub: "00000000-0000-0000-0000-000000000001",
  role: "panitia",
  email: "admin@test.com",
});

const auth = () => ({ Authorization: `Bearer ${token}` });

const createDivisionAuth = async () => {
  const panitia = await PanitiaUserModel.create({
    nim: `division-admin-${crypto.randomUUID()}`,
    name: "Division Admin",
    email: `division-admin-${crypto.randomUUID()}@test.com`,
    password: "Password123!",
    divisi: "Dockmaster",
    isVerified: true,
  });

  return {
    Authorization: `Bearer ${signAccessToken({
      sub: panitia.id,
      role: "panitia",
      email: panitia.email,
    })}`,
  };
};

describe("Mahasiswa User API", () => {
  beforeEach(async () => {
    await MailJobEventModel.destroy({ truncate: true, cascade: true });
    await MailJobModel.destroy({ truncate: true, cascade: true });
    await TicketInternal.destroy({ truncate: true, cascade: true });
    await MahasiswaUserModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates a mahasiswa user", async () => {
    const res = await request(app)
      .post("/api/mahasiswausers")
      .send(sampleInput);

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Suta Viriya Ferdinand Oey");
    expect(res.body.password).toBeUndefined();
  });

  it("hashes the password before storing it", async () => {
    const created = await request(app)
      .post("/api/mahasiswausers")
      .send(sampleInput);

    const stored = await MahasiswaUserModel.findByPk(created.body.id);
    expect(stored?.password).not.toBe(sampleInput.password);
  });

  it("rejects missing nim", async () => {
    const res = await request(app).post("/api/mahasiswausers").send({
      email: "x@x.com",
      name: "X",
      turnstileToken: "1x00000000000000000000AA",
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/NIM is required/);
  });

  it("rejects a short password", async () => {
    const res = await request(app)
      .post("/api/mahasiswausers")
      .send({ ...sampleInput, password: "short" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Password must be at least 8 characters/);
  });

  it("rejects duplicate nim", async () => {
    await request(app).post("/api/mahasiswausers").send(sampleInput);

    const res = await request(app)
      .post("/api/mahasiswausers")
      .send({ ...sampleInput, email: "other@student.umn.ac.id" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/NIM is already registered/);
  });

  it("rejects a NIM that is not registered as a current mahasiswa baru", async () => {
    const res = await request(app)
      .post("/api/mahasiswausers")
      .send({ ...sampleInput, nim: "99999999999" });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(
      /NIM is not registered as a current mahasiswa baru/,
    );
  });

  it("returns 401 when listing without a token", async () => {
    const res = await request(app).get("/api/mahasiswausers");
    expect(res.status).toBe(401);
  });

  it("lists mahasiswa users", async () => {
    await request(app).post("/api/mahasiswausers").send(sampleInput);

    const res = await request(app).get("/api/mahasiswausers").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it("gets a mahasiswa user by id", async () => {
    const created = await request(app)
      .post("/api/mahasiswausers")
      .send(sampleInput);

    const res = await request(app)
      .get(`/api/mahasiswausers/${created.body.id}`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.nim).toBe(sampleInput.nim);
  });

  it("returns 404 for a non-existent id", async () => {
    const res = await request(app)
      .get("/api/mahasiswausers/00000000-0000-0000-0000-000000000000")
      .set(auth());

    expect(res.status).toBe(404);
  });

  it("updates a mahasiswa user", async () => {
    const created = await request(app)
      .post("/api/mahasiswausers")
      .send(sampleInput);

    const res = await request(app)
      .patch(`/api/mahasiswausers/${created.body.id}`)
      .set(await createDivisionAuth())
      .send({ whatsapp: "089999999999" });

    expect(res.status).toBe(200);
    expect(res.body.whatsapp).toBe("089999999999");
  });

  it("deletes a mahasiswa user", async () => {
    const created = await request(app)
      .post("/api/mahasiswausers")
      .send(sampleInput);

    const res = await request(app)
      .delete(`/api/mahasiswausers/${created.body.id}`)
      .set(await createDivisionAuth());

    expect(res.status).toBe(200);
    expect(res.body.message).toBe(
      "Mahasiswa user Suta Viriya Ferdinand Oey successfully deleted.",
    );
  });

  it("returns 404 when deleting a non-existent id", async () => {
    const res = await request(app)
      .delete("/api/mahasiswausers/00000000-0000-0000-0000-000000000000")
      .set(await createDivisionAuth());

    expect(res.status).toBe(404);
  });
});
