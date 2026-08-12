import request from "supertest";
import app from "../src/app.js";
import { DIVISIONS } from "../src/constants/division.constants.js";
import { sequelize } from "../src/models/index.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import TicketInternal from "../src/models/ticketinternal.model.js";
import TicketQrToken from "../src/models/ticketqrtoken.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";
import type { Division } from "../src/constants/division.constants.js";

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

const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

const createPanitiaToken = async (
  divisi: Division,
  identifier: string,
): Promise<string> => {
  const panitia = await PanitiaUserModel.create({
    nim: `ticket-internal-${identifier}`,
    name: `Ticket Internal ${identifier}`,
    email: `ticket-internal-${identifier}@maxima.local`,
    password: "Password123!",
    divisi,
    isVerified: true,
  });

  return signAccessToken({
    sub: panitia.id,
    role: "panitia",
    email: panitia.email,
  });
};

let panitiaToken: string;

describe("Internal Ticket API", () => {
  beforeEach(async () => {
    await TicketQrToken.destroy({ truncate: true, cascade: true });
    await TicketInternal.destroy({ truncate: true, cascade: true });
    await MahasiswaUserModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
    panitiaToken = await createPanitiaToken(DIVISIONS.Navigator, "navigator");
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates an internal ticket", async () => {
    const mahasiswaUser = await createMahasiswaUser();

    const res = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswaUser.id });

    expect(res.status).toBe(201);
    expect(res.body.mahasiswaUserId).toBe(mahasiswaUser.id);
    expect(res.body.checkedInAt).toBeNull();
  });

  it("rejects missing mahasiswaUserId", async () => {
    const res = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Mahasiswa user ID/);
  });

  it("lists internal tickets with mahasiswa user data", async () => {
    const mahasiswaUser = await createMahasiswaUser();

    await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .get("/api/tickets/internal")
      .set(auth(panitiaToken));

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].mahasiswaUser.id).toBe(mahasiswaUser.id);
  });

  it("gets an internal ticket by id", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .get(`/api/tickets/internal/${created.body.id}`)
      .set(auth(panitiaToken));

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(created.body.id);
    expect(res.body.mahasiswaUser.id).toBe(mahasiswaUser.id);
  });

  it("manual check-in sets checkedInAt", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .patch(`/api/tickets/internal/${created.body.id}/manual-check-in`)
      .set(auth(panitiaToken));

    expect(res.status).toBe(200);
    expect(res.body.checkedInAt).toEqual(expect.any(String));
    expect(res.body.mahasiswaUser.id).toBe(mahasiswaUser.id);
  });

  it("deletes an internal ticket", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswaUser.id });

    const res = await request(app)
      .delete(`/api/tickets/internal/${created.body.id}`)
      .set(auth(panitiaToken));

    expect(res.status).toBe(204);
  });

  it("returns 404 for a non-existent internal ticket", async () => {
    const res = await request(app)
      .get("/api/tickets/internal/00000000-0000-0000-0000-000000000000")
      .set(auth(panitiaToken));

    expect(res.status).toBe(404);
  });

  it("protects internal ticket administration routes", async () => {
    const res = await request(app).get("/api/tickets/internal");

    expect(res.status).toBe(401);
  });

  it("allows Navigator, Dockmaster, and Admiral to administer internal tickets", async () => {
    const registrasiToken = await createPanitiaToken(
      DIVISIONS.Dockmaster,
      "dockmaster",
    );
    const admiralToken = await createPanitiaToken(DIVISIONS.Admiral, "admiral");

    const [navigatorResponse, dockmasterResponse, admiralResponse] =
      await Promise.all([
        request(app).get("/api/tickets/internal").set(auth(panitiaToken)),
        request(app).get("/api/tickets/internal").set(auth(registrasiToken)),
        request(app).get("/api/tickets/internal").set(auth(admiralToken)),
      ]);

    expect(navigatorResponse.status).toBe(200);
    expect(dockmasterResponse.status).toBe(200);
    expect(admiralResponse.status).toBe(200);
  });

  it("rejects other panitia divisions from internal ticket administration", async () => {
    const restrictedToken = await createPanitiaToken(
      DIVISIONS.Anchorhold,
      "anchorhold",
    );

    const res = await request(app)
      .get("/api/tickets/internal")
      .set(auth(restrictedToken));

    expect(res.status).toBe(403);
  });

  it.each(["mahasiswa", "external"] as const)(
    "blocks %s users from internal ticket administration",
    async (role) => {
      const user =
        role === "mahasiswa"
          ? await createMahasiswaUser()
          : await ExternalUserModel.create({
              googleId: "internal-ticket-external-user",
              email: "internal-ticket-external@maxima.local",
              name: "Internal Ticket External User",
              whatsapp: "081234567890",
            });
      const token = signAccessToken({
        sub: user.id,
        role,
        email: user.email,
      });

      const res = await request(app)
        .get("/api/tickets/internal")
        .set(auth(token));

      expect(res.status).toBe(403);
    },
  );

  it("claims one ticket idempotently for the authenticated mahasiswa", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const token = signAccessToken({
      sub: mahasiswaUser.id,
      role: "mahasiswa",
      email: mahasiswaUser.email,
    });

    const first = await request(app)
      .post("/api/tickets/internal/claim")
      .set(auth(token));
    const second = await request(app)
      .post("/api/tickets/internal/claim")
      .set(auth(token));

    expect(first.status).toBe(201);
    expect(second.status).toBe(200);
    expect(second.body.id).toBe(first.body.id);
    expect(first.body.qrPayload).toEqual(expect.any(String));
    expect(second.body.qrPayload).toBe(first.body.qrPayload);
    expect(
      await TicketInternal.count({
        where: { mahasiswaUserId: mahasiswaUser.id },
      }),
    ).toBe(1);
  });

  it("repairs a missing QR token on an existing claimed ticket", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const existingTicket = await TicketInternal.create({
      mahasiswaUserId: mahasiswaUser.id,
    });
    const token = signAccessToken({
      sub: mahasiswaUser.id,
      role: "mahasiswa",
      email: mahasiswaUser.email,
    });

    const res = await request(app)
      .post("/api/tickets/internal/claim")
      .set(auth(token));

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(existingTicket.id);
    expect(res.body.qrPayload).toEqual(expect.any(String));
    expect(
      await TicketQrToken.count({
        where: { ticketInternalId: existingTicket.id },
      }),
    ).toBe(1);
  });

  it("returns one ticket when two claims arrive concurrently", async () => {
    const mahasiswaUser = await createMahasiswaUser();
    const token = signAccessToken({
      sub: mahasiswaUser.id,
      role: "mahasiswa",
      email: mahasiswaUser.email,
    });

    const [first, second] = await Promise.all([
      request(app).post("/api/tickets/internal/claim").set(auth(token)),
      request(app).post("/api/tickets/internal/claim").set(auth(token)),
    ]);

    expect([first.status, second.status].sort()).toEqual([200, 201]);
    expect(second.body.id).toBe(first.body.id);
    expect(second.body.qrPayload).toBe(first.body.qrPayload);
    expect(
      await TicketInternal.count({
        where: { mahasiswaUserId: mahasiswaUser.id },
      }),
    ).toBe(1);
    expect(
      await TicketQrToken.count({
        where: { ticketInternalId: first.body.id },
      }),
    ).toBe(1);
  });

  it("allows only mahasiswa users to claim an internal ticket", async () => {
    const missingAuth = await request(app).post("/api/tickets/internal/claim");
    const forbidden = await request(app)
      .post("/api/tickets/internal/claim")
      .set(auth(panitiaToken));

    expect(missingAuth.status).toBe(401);
    expect(forbidden.status).toBe(403);
  });
});
