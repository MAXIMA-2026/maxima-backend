import crypto from "node:crypto";
import request from "supertest";
import type { Division } from "../src/constants/division.constants.js";
import { DIVISIONS } from "../src/constants/division.constants.js";
import app from "../src/app.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import OrganisasiModel from "../src/models/organisasi.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import StateModel from "../src/models/state.model.js";
import StateRegistrationModel from "../src/models/stateregistration.model.js";
import { sequelize } from "../src/models/index.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const managerDivisions: Division[] = [
  DIVISIONS.Admiral,
  DIVISIONS.Helmsman,
  DIVISIONS.Navigator,
  DIVISIONS.Dockmaster,
];

const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

const createPanitiaToken = async (divisi: Division): Promise<string> => {
  const suffix = crypto.randomUUID();
  const panitia = await PanitiaUserModel.create({
    nim: `nim-${suffix}`,
    name: `${divisi} User`,
    email: `${suffix}@panitia.test`,
    password: "supersecret123",
    divisi,
    isVerified: true,
  });

  return signAccessToken({
    sub: panitia.id,
    role: "panitia",
    email: panitia.email,
  });
};

const createMahasiswa = async (label: string): Promise<MahasiswaUserModel> =>
  MahasiswaUserModel.create({
    nim: `nim-${label}-${crypto.randomUUID()}`,
    email: `${label}-${crypto.randomUUID()}@student.test`,
    name: `${label} Mahasiswa`,
    angkatan: 2026,
    prodi: "Informatika",
    whatsapp: "628123456789",
    lineId: `${label}-line`,
    password: "supersecret123",
  });

const mahasiswaToken = (mahasiswa: MahasiswaUserModel): string =>
  signAccessToken({
    sub: mahasiswa.id,
    role: "mahasiswa",
    email: mahasiswa.email,
  });

describe("State Registration RBAC", () => {
  let firstMahasiswa: MahasiswaUserModel;
  let secondMahasiswa: MahasiswaUserModel;
  let firstState: StateModel;
  let secondState: StateModel;
  let firstRegistration: StateRegistrationModel;
  let secondRegistration: StateRegistrationModel;

  beforeEach(async () => {
    await StateRegistrationModel.destroy({ truncate: true, cascade: true });
    await StateModel.destroy({ truncate: true, cascade: true });
    await OrganisasiModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
    await MahasiswaUserModel.destroy({ truncate: true, cascade: true });

    const organisasi = await OrganisasiModel.create({
      namaOrganisasi: "BEM FE",
    });
    firstMahasiswa = await createMahasiswa("first");
    secondMahasiswa = await createMahasiswa("second");
    firstState = await StateModel.create({
      organisationId: organisasi.id,
      stateName: "First State",
      logoUrl: null,
      imageUrl: null,
      description: null,
      quota: 10,
      scheduledAt: new Date("2026-08-20T08:00:00.000Z"),
      endsAt: new Date("2026-08-20T12:00:00.000Z"),
      location: "Main Hall",
    });
    secondState = await StateModel.create({
      organisationId: organisasi.id,
      stateName: "Second State",
      logoUrl: null,
      imageUrl: null,
      description: null,
      quota: 10,
      scheduledAt: new Date("2026-08-21T08:00:00.000Z"),
      endsAt: new Date("2026-08-21T12:00:00.000Z"),
      location: "Room A",
    });
    firstRegistration = await StateRegistrationModel.create({
      stateId: firstState.id,
      mahasiswaUserId: firstMahasiswa.id,
      absenAwal: null,
      absenAkhir: null,
    });
    secondRegistration = await StateRegistrationModel.create({
      stateId: secondState.id,
      mahasiswaUserId: secondMahasiswa.id,
      absenAwal: null,
      absenAkhir: null,
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("registers the authenticated mahasiswa and ignores a spoofed user ID", async () => {
    const response = await request(app)
      .post("/api/stateregistrations")
      .set(auth(mahasiswaToken(firstMahasiswa)))
      .send({
        stateId: secondState.id,
        mahasiswaUserId: secondMahasiswa.id,
      });

    expect(response.status).toBe(201);
    expect(response.body.mahasiswaUserId).toBe(firstMahasiswa.id);
    expect(response.body.mahasiswaUserId).not.toBe(secondMahasiswa.id);
  });

  it("allows registration while a State quota is still TBD", async () => {
    await secondState.update({ quota: null });

    const response = await request(app)
      .post("/api/stateregistrations")
      .set(auth(mahasiswaToken(firstMahasiswa)))
      .send({ stateId: secondState.id });

    expect(response.status).toBe(201);
  });

  it("returns only the authenticated mahasiswa's registrations from /me", async () => {
    const response = await request(app)
      .get("/api/stateregistrations/me")
      .set(auth(mahasiswaToken(firstMahasiswa)));

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].id).toBe(firstRegistration.id);
    expect(response.body[0].mahasiswaUserId).toBe(firstMahasiswa.id);
  });

  it("prevents mahasiswa from reading or mutating another registration", async () => {
    const token = mahasiswaToken(firstMahasiswa);

    expect(
      (
        await request(app)
          .get(`/api/stateregistrations/${secondRegistration.id}`)
          .set(auth(token))
      ).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .patch(`/api/stateregistrations/${secondRegistration.id}`)
          .set(auth(token))
          .send({ status: "Hadir" })
      ).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .delete(`/api/stateregistrations/${secondRegistration.id}`)
          .set(auth(token))
      ).status,
    ).toBe(403);
  });

  it.each(managerDivisions)(
    "allows %s to manage registrations and list mahasiswa by State",
    async (division) => {
      const token = await createPanitiaToken(division);

      const listResponse = await request(app)
        .get("/api/stateregistrations")
        .set(auth(token));
      const getResponse = await request(app)
        .get(`/api/stateregistrations/${firstRegistration.id}`)
        .set(auth(token));
      const stateResponse = await request(app)
        .get(`/api/stateregistrations/state/${firstState.id}`)
        .set(auth(token));
      const patchResponse = await request(app)
        .patch(`/api/stateregistrations/${firstRegistration.id}`)
        .set(auth(token))
        .send({ absenAwal: "2026-08-20T08:00:00.000Z" });
      const statusResponse = await request(app)
        .patch(`/api/stateregistrations/${firstRegistration.id}/manual-status`)
        .set(auth(token))
        .send({ status: "Hadir" });
      const deleteResponse = await request(app)
        .delete(`/api/stateregistrations/${secondRegistration.id}`)
        .set(auth(token));

      expect(listResponse.status).toBe(200);
      expect(getResponse.status).toBe(200);
      expect(stateResponse.status).toBe(200);
      expect(stateResponse.body).toHaveLength(1);
      expect(stateResponse.body[0].mahasiswaUserId).toBe(firstMahasiswa.id);
      expect(patchResponse.status).toBe(200);
      expect(patchResponse.body.status).toBe("Tidak Absen Akhir");
      expect(statusResponse.status).toBe(200);
      expect(statusResponse.body.status).toBe("Hadir");
      expect(deleteResponse.status).toBe(200);
    },
  );

  it("blocks unapproved panitia divisions from registration administration", async () => {
    const token = await createPanitiaToken(DIVISIONS.Anchorhold);

    expect(
      (await request(app).get("/api/stateregistrations").set(auth(token)))
        .status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .get(`/api/stateregistrations/state/${firstState.id}`)
          .set(auth(token))
      ).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .get(`/api/stateregistrations/${firstRegistration.id}`)
          .set(auth(token))
      ).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .patch(`/api/stateregistrations/${firstRegistration.id}`)
          .set(auth(token))
          .send({ status: "Hadir" })
      ).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .delete(`/api/stateregistrations/${firstRegistration.id}`)
          .set(auth(token))
      ).status,
    ).toBe(403);
  });

  it("rejects unauthenticated registration access", async () => {
    expect((await request(app).get("/api/stateregistrations/me")).status).toBe(
      401,
    );
    expect(
      (await request(app).post("/api/stateregistrations").send({})).status,
    ).toBe(401);
    expect((await request(app).get("/api/stateregistrations")).status).toBe(
      401,
    );
  });
});
