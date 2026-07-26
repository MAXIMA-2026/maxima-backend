import request from "supertest";
import app from "../src/app.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import { sequelize } from "../src/models/index.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketInternal from "../src/models/ticketinternal.model.js";
import TicketQrToken from "../src/models/ticketqrtoken.model.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const mahasiswaInput = {
  nim: "00000113941",
  email: "ticket-owner@student.umn.ac.id",
  name: "Ticket Owner",
  angkatan: 2024,
  prodi: "Informatika",
  whatsapp: "081234567890",
  lineId: "ticketowner",
  password: "supersecret123",
};

const otherMahasiswaInput = {
  ...mahasiswaInput,
  nim: "00000113942",
  email: "other-ticket-owner@student.umn.ac.id",
  name: "Other Ticket Owner",
  lineId: "otherticketowner",
};

const externalUserInput = {
  googleId: "ticket-qr-external-google-id",
  email: "ticket-qr-external@maxima.local",
  name: "Ticket QR External User",
};

const externalTicketInput = {
  name: "External Ticket Holder",
  email: "external-holder@maxima.local",
  whatsapp: "089876543210",
};

const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

let panitiaToken: string;

const createMahasiswa = (
  input = mahasiswaInput,
): Promise<MahasiswaUserModel> => {
  return MahasiswaUserModel.create(input);
};

const mahasiswaToken = (user: MahasiswaUserModel) =>
  signAccessToken({
    sub: user.id,
    role: "mahasiswa",
    email: user.email,
  });

describe("Ticket QR API", () => {
  beforeEach(async () => {
    await TicketQrToken.destroy({ truncate: true, cascade: true });
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketInternal.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
    await MahasiswaUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
    const panitia = await PanitiaUserModel.create({
      nim: "ticket-qr-panitia",
      name: "Ticket QR Panitia",
      email: "ticket-qr-panitia@maxima.local",
      password: "Password123!",
      divisi: "Dockmaster",
      isVerified: true,
    });
    panitiaToken = signAccessToken({
      sub: panitia.id,
      role: "panitia",
      email: panitia.email,
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("issues an internal ticket QR payload without leaking personal data", async () => {
    const mahasiswa = await createMahasiswa();

    const res = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswa.id });

    expect(res.status).toBe(201);
    expect(res.body.qrPayload).toEqual(expect.any(String));
    expect(res.body.qrPayload).not.toContain(res.body.id);
    expect(res.body.qrPayload).not.toContain(mahasiswa.email);
    expect(res.body.qrPayload).not.toContain(mahasiswa.name);
    expect(res.body.qrPayload).not.toContain(mahasiswa.whatsapp);

    const tokenRecord = await TicketQrToken.findOne({
      where: { ticketInternalId: res.body.id },
    });

    expect(tokenRecord).toBeTruthy();
    expect(tokenRecord?.tokenHash).toEqual(expect.any(String));
    expect(tokenRecord?.encryptedToken).toEqual(expect.any(String));
  });

  it("issues an external ticket QR only after payment", async () => {
    const externalUser = await ExternalUserModel.create(externalUserInput);
    const created = await request(app)
      .post("/api/tickets/external")
      .set(auth(panitiaToken))
      .send({ ...externalTicketInput, externalUserId: externalUser.id });

    expect(created.status).toBe(201);
    expect(created.body.qrPayload).toBeUndefined();
    expect(
      await TicketQrToken.findOne({
        where: { ticketExternalId: created.body.id },
      }),
    ).toBeNull();

    const paid = await request(app)
      .patch(`/api/tickets/external/${created.body.id}/manual-payment`)
      .set(auth(panitiaToken));

    expect(paid.status).toBe(200);
    expect(paid.body.qrPayload).toEqual(expect.any(String));
    expect(paid.body.qrPayload).not.toContain(created.body.id);
    expect(paid.body.qrPayload).not.toContain(externalTicketInput.email);
    expect(paid.body.qrPayload).not.toContain(externalTicketInput.whatsapp);
  });

  it("returns only the authenticated mahasiswa ticket QR payloads", async () => {
    const owner = await createMahasiswa();
    const otherOwner = await createMahasiswa(otherMahasiswaInput);
    const ownerTicket = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: owner.id });
    await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: otherOwner.id });

    const res = await request(app)
      .get("/api/tickets/me")
      .set(auth(mahasiswaToken(owner)));

    expect(res.status).toBe(200);
    expect(res.body.ticketInternal).toHaveLength(1);
    expect(res.body.ticketExternal).toBeNull();
    expect(res.body.ticketInternal[0].id).toBe(ownerTicket.body.id);
    expect(res.body.ticketInternal[0].qrPayload).toEqual(expect.any(String));
  });

  it("verifies a QR token without checking in the ticket", async () => {
    const mahasiswa = await createMahasiswa();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswa.id });

    const res = await request(app)
      .post("/api/tickets/check-in/verify")
      .set(auth(panitiaToken))
      .send({ token: created.body.qrPayload });

    expect(res.status).toBe(200);
    expect(res.body.ticketInternal).toBeTruthy();
    expect(res.body.ticketInternal.id).toBe(created.body.id);
    expect(res.body.ticketExternal).toBeNull();

    const ticket = await TicketInternal.findByPk(created.body.id);
    expect(ticket?.checkedInAt).toBeNull();
  });

  it("confirms a QR token once and rejects a second confirm without ticket details", async () => {
    const mahasiswa = await createMahasiswa();
    const created = await request(app)
      .post("/api/tickets/internal")
      .set(auth(panitiaToken))
      .send({ mahasiswaUserId: mahasiswa.id });

    const first = await request(app)
      .post("/api/tickets/check-in/confirm")
      .set(auth(panitiaToken))
      .send({ token: created.body.qrPayload });

    expect(first.status).toBe(200);
    expect(first.body.checkedInAt).toEqual(expect.any(String));
    expect(first.body.ticketInternal).toBeTruthy();
    expect(first.body.ticketInternal.id).toBe(created.body.id);
    expect(first.body.ticketExternal).toBeNull();

    const second = await request(app)
      .post("/api/tickets/check-in/confirm")
      .set(auth(panitiaToken))
      .send({ token: created.body.qrPayload });

    expect(second.status).toBe(409);
    expect(second.body.message).toBe("Ticket has already been checked in.");
  });

  it("protects QR scan endpoints for panitia only", async () => {
    const mahasiswa = await createMahasiswa();
    const token = mahasiswaToken(mahasiswa);

    const missingAuth = await request(app)
      .post("/api/tickets/check-in/verify")
      .send({ token: "anything" });

    expect(missingAuth.status).toBe(401);

    const forbidden = await request(app)
      .post("/api/tickets/check-in/verify")
      .set(auth(token))
      .send({ token: "anything" });

    expect(forbidden.status).toBe(403);
  });
});
