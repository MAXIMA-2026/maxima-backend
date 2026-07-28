import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import TicketInternal from "../src/models/ticketinternal.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const sampleMahasiswaUser = {
  nim: "00000113941",
  email: "ticket-internal@student.umn.ac.id",
  name: "Ticket Internal User",
  angkatan: 2024,
  prodi: "Informatika",
  whatsapp: "081234567890",
  lineId: "ticketinternal",
  password: "supersecret123",
};

const createMahasiswaUser = async (): Promise<MahasiswaUserModel> => {
  return MahasiswaUserModel.create(sampleMahasiswaUser);
};

const auth = () => ({
  Authorization: `Bearer ${signAccessToken({
    sub: "00000000-0000-0000-0000-000000000001",
    role: "panitia",
    email: "ticket-internal-admin@test.com",
  })}`,
});

describe("Internal Ticket API", () => {
  beforeEach(async () => {
    await TicketInternal.destroy({ truncate: true, cascade: true });
    await MahasiswaUserModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates an internal ticket", async () => {
    const mahasiswaUser = await createMahasiswaUser();

    const res = await request(app)
      .post("/api/tickets/internal")
      .set(auth())
      .send({ mahasiswaUserId: mahasiswaUser.id });

    expect(res.status).toBe(201);
    expect(res.body.mahasiswaUserId).toBe(mahasiswaUser.id);
    expect(res.body.checkedInAt).toBeNull();
  });

  it("rejects missing mahasiswaUserId", async () => {
    const res = await request(app)
      .post("/api/tickets/internal")
      .set(auth())
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Mahasiswa user ID/);
  });

  it("lists internal tickets with mahasiswa user data", async () => {
    const mahasiswaUser = await createMahasiswaUser();

    await request(app)
      .post("/api/tickets/internal")
      .set(auth())
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app).get("/api/tickets/internal").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].mahasiswaUser.id).toBe(mahasiswaUser.id);
  });

  it("gets an internal ticket by id", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth())
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .get(`/api/tickets/internal/${created.body.id}`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(created.body.id);
    expect(res.body.mahasiswaUser.id).toBe(mahasiswaUser.id);
  });

  it("manual check-in sets checkedInAt", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth())
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .patch(`/api/tickets/internal/${created.body.id}/manual-check-in`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.checkedInAt).toEqual(expect.any(String));
    expect(res.body.mahasiswaUser.id).toBe(mahasiswaUser.id);
  });

  it("deletes an internal ticket", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth())
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .delete(`/api/tickets/internal/${created.body.id}`)
      .set(auth());

    expect(res.status).toBe(204);
  });

  it("returns 404 for a non-existent internal ticket", async () => {
    const res = await request(app)
      .get("/api/tickets/internal/00000000-0000-0000-0000-000000000000")
      .set(auth());

    expect(res.status).toBe(404);
  });
});
