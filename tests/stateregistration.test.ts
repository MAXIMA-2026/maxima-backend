import crypto from "node:crypto";
import request from "supertest";
import type { Division } from "../src/constants/division.constants.js";
import { DIVISIONS } from "../src/constants/division.constants.js";
import app from "../src/app.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import OrganisasiModel from "../src/models/organisasi.model.js";
import OrganisatorUserModel from "../src/models/organisatoruser.model.js";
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

const createOrganisatorToken = async (
  organisasiId: number,
): Promise<string> => {
  const suffix = crypto.randomUUID();
  const organisator = await OrganisatorUserModel.create({
    nim: `org-${suffix}`,
    name: "Organisator User",
    email: `${suffix}@organisator.test`,
    password: "supersecret123",
    organisasiId,
    isVerified: true,
    acceptedAt: new Date(),
  });

  return signAccessToken({
    sub: organisator.id,
    role: "organisator",
    email: organisator.email,
  });
};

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
    await OrganisatorUserModel.destroy({ truncate: true, cascade: true });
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

  it("lets mahasiswa submit fewer than 3 sessions and add another day later", async () => {
    const firstResponse = await request(app)
      .post("/api/stateregistrations/selection")
      .set(auth(mahasiswaToken(firstMahasiswa)))
      .send({ stateIds: [secondState.id] });

    expect(firstResponse.status).toBe(201);
    expect(firstResponse.body).toHaveLength(2);
  });

  it("rejects a second STATE on the same Jakarta day", async () => {
    const sameDayState = await StateModel.create({
      organisationId: firstState.organisationId,
      stateName: "Same Day State",
      logoUrl: null,
      imageUrl: null,
      description: null,
      quota: 10,
      scheduledAt: new Date("2026-08-20T10:20:00.000Z"),
      endsAt: new Date("2026-08-20T14:00:00.000Z"),
      location: "Room B",
    });

    const response = await request(app)
      .post("/api/stateregistrations/selection")
      .set(auth(mahasiswaToken(firstMahasiswa)))
      .send({ stateIds: [sameDayState.id] });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Choose only one STATE session per day.",
    );
  });

  it("rejects selections beyond 3 total registrations", async () => {
    const thirdState = await StateModel.create({
      organisationId: firstState.organisationId,
      stateName: "Third State",
      logoUrl: null,
      imageUrl: null,
      description: null,
      quota: 10,
      scheduledAt: new Date("2026-08-22T10:20:00.000Z"),
      endsAt: new Date("2026-08-22T14:00:00.000Z"),
      location: "Room C",
    });
    const fourthState = await StateModel.create({
      organisationId: firstState.organisationId,
      stateName: "Fourth State",
      logoUrl: null,
      imageUrl: null,
      description: null,
      quota: 10,
      scheduledAt: new Date("2026-08-23T10:20:00.000Z"),
      endsAt: new Date("2026-08-23T14:00:00.000Z"),
      location: "Room D",
    });

    const response = await request(app)
      .post("/api/stateregistrations/selection")
      .set(auth(mahasiswaToken(firstMahasiswa)))
      .send({ stateIds: [secondState.id, thirdState.id, fourthState.id] });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "You can register for a maximum of 3 STATE sessions.",
    );
  });

  it("checks quota atomically and does not partially save a selection", async () => {
    await secondState.update({ quota: 1 });
    const availableState = await StateModel.create({
      organisationId: firstState.organisationId,
      stateName: "Available State",
      logoUrl: null,
      imageUrl: null,
      description: null,
      quota: 10,
      scheduledAt: new Date("2026-08-22T10:20:00.000Z"),
      endsAt: new Date("2026-08-22T14:00:00.000Z"),
      location: "Room E",
    });

    const response = await request(app)
      .post("/api/stateregistrations/selection")
      .set(auth(mahasiswaToken(firstMahasiswa)))
      .send({ stateIds: [secondState.id, availableState.id] });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Second State is already full.");
    expect(
      await StateRegistrationModel.count({
        where: { mahasiswaUserId: firstMahasiswa.id },
      }),
    ).toBe(1);
  });

  it("returns only the authenticated mahasiswa's registrations from /me", async () => {
    const response = await request(app)
      .get("/api/stateregistrations/me")
      .set(auth(mahasiswaToken(firstMahasiswa)));

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].id).toBe(firstRegistration.id);
    expect(response.body[0].mahasiswaUserId).toBe(firstMahasiswa.id);
    expect(response.body[0].stateChangeUsed).toBe(false);
  });

  it("allows a mahasiswa to change one of their STATE registrations exactly once", async () => {
    const token = mahasiswaToken(firstMahasiswa);

    const response = await request(app)
      .post(`/api/stateregistrations/${firstRegistration.id}/change`)
      .set(auth(token));

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
    expect(
      await StateRegistrationModel.findByPk(firstRegistration.id),
    ).toBeNull();
    await firstMahasiswa.reload();
    expect(firstMahasiswa.stateChangeUsed).toBe(true);

    const replacement = await request(app)
      .post("/api/stateregistrations/selection")
      .set(auth(token))
      .send({ stateIds: [secondState.id] });
    expect(replacement.status).toBe(201);
    expect(replacement.body[0].stateChangeUsed).toBe(true);

    const secondChange = await request(app)
      .post(`/api/stateregistrations/${replacement.body[0].id}/change`)
      .set(auth(token));
    expect(secondChange.status).toBe(400);
    expect(secondChange.body.message).toBe(
      "You have already used your one STATE change.",
    );
  });

  it("does not let a mahasiswa use their change on another student's registration", async () => {
    const response = await request(app)
      .post(`/api/stateregistrations/${secondRegistration.id}/change`)
      .set(auth(mahasiswaToken(firstMahasiswa)));

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("State registration not found.");
    await firstMahasiswa.reload();
    expect(firstMahasiswa.stateChangeUsed).toBe(false);
    expect(
      await StateRegistrationModel.findByPk(secondRegistration.id),
    ).not.toBeNull();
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

  it("lets an organisator list registrations only for their organisation's STATE", async () => {
    const ownToken = await createOrganisatorToken(firstState.organisationId);
    const otherOrganisation = await OrganisasiModel.create({
      namaOrganisasi: "Other organisation",
    });
    const otherToken = await createOrganisatorToken(otherOrganisation.id);

    const ownResponse = await request(app)
      .get(`/api/stateregistrations/state/${firstState.id}`)
      .set(auth(ownToken));
    const otherResponse = await request(app)
      .get(`/api/stateregistrations/state/${firstState.id}`)
      .set(auth(otherToken));

    expect(ownResponse.status).toBe(200);
    expect(ownResponse.body).toHaveLength(1);
    expect(otherResponse.status).toBe(403);
  });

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
