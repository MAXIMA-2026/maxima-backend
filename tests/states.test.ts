import crypto from "node:crypto";
import request from "supertest";
import type { Division } from "../src/constants/division.constants.js";
import { DIVISIONS } from "../src/constants/division.constants.js";
import app from "../src/app.js";
import OrganisasiModel from "../src/models/organisasi.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import OrganisatorUserModel from "../src/models/organisatoruser.model.js";
import StateModel from "../src/models/state.model.js";
import StateRegistrationModel from "../src/models/stateregistration.model.js";
import { sequelize } from "../src/models/index.js";
import { signAccessToken } from "../src/utils/jwt.utils.js";

const readerDivisions: Division[] = [
  DIVISIONS.Helmsman,
  DIVISIONS.Navigator,
  DIVISIONS.Dockmaster,
  DIVISIONS.Admiral,
];

const managerDivisions: Division[] = [
  DIVISIONS.Helmsman,
  DIVISIONS.Navigator,
  DIVISIONS.Admiral,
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

const createOrganisatorToken = async (
  organisationId: number,
): Promise<string> => {
  const suffix = crypto.randomUUID();
  const organisator = await OrganisatorUserModel.create({
    nim: `org-${suffix}`,
    name: "Organisator User",
    email: `${suffix}@organisator.test`,
    password: "supersecret123",
    organisasiId: organisationId,
    isVerified: true,
    acceptedAt: new Date(),
  });
  return signAccessToken({
    sub: organisator.id,
    role: "organisator",
    email: organisator.email,
  });
};

describe("State RBAC", () => {
  let organisasi: OrganisasiModel;
  let state: StateModel;

  beforeEach(async () => {
    await StateRegistrationModel.destroy({ truncate: true, cascade: true });
    await StateModel.destroy({ truncate: true, cascade: true });
    await OrganisasiModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true, cascade: true });
    await OrganisatorUserModel.destroy({ truncate: true, cascade: true });

    organisasi = await OrganisasiModel.create({ namaOrganisasi: "BEM FE" });
    state = await StateModel.create({
      organisationId: organisasi.id,
      stateName: "Opening Ceremony",
      logoUrl: null,
      imageUrl: null,
      description: null,
      groupLink: null,
      dresscode: null,
      quota: 100,
      scheduledAt: new Date("2026-08-20T08:00:00.000Z"),
      endsAt: new Date("2026-08-20T12:00:00.000Z"),
      location: "Main Hall",
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("requires authentication for State endpoints", async () => {
    expect((await request(app).get("/api/states")).status).toBe(401);
    expect((await request(app).post("/api/states").send({})).status).toBe(401);
  });

  it.each(readerDivisions)(
    "allows %s to list and get States",
    async (division) => {
      const token = await createPanitiaToken(division);

      const listResponse = await request(app)
        .get("/api/states")
        .set(auth(token));
      const getResponse = await request(app)
        .get(`/api/states/${state.id}`)
        .set(auth(token));

      expect(listResponse.status).toBe(200);
      expect(getResponse.status).toBe(200);
      expect(getResponse.body.id).toBe(state.id);
    },
  );

  it.each(managerDivisions)(
    "allows %s to create, update, and delete States",
    async (division) => {
      const token = await createPanitiaToken(division);
      const createResponse = await request(app)
        .post("/api/states")
        .set(auth(token))
        .send({
          organisationId: organisasi.id,
          stateName: `${division} State`,
          quota: 50,
          scheduledAt: "2026-08-21T08:00:00.000Z",
          endsAt: "2026-08-21T12:00:00.000Z",
          location: "Room A",
        });

      expect(createResponse.status).toBe(201);

      const patchResponse = await request(app)
        .patch(`/api/states/${createResponse.body.id}`)
        .set(auth(token))
        .send({ quota: 75 });
      expect(patchResponse.status).toBe(200);
      expect(patchResponse.body.quota).toBe(75);

      const deleteResponse = await request(app)
        .delete(`/api/states/${createResponse.body.id}`)
        .set(auth(token));
      expect(deleteResponse.status).toBe(200);
    },
  );

  it("allows Dockmaster to read but not mutate States", async () => {
    const token = await createPanitiaToken(DIVISIONS.Dockmaster);

    expect(
      (await request(app).get("/api/states").set(auth(token))).status,
    ).toBe(200);
    expect(
      (await request(app).post("/api/states").set(auth(token)).send({})).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .patch(`/api/states/${state.id}`)
          .set(auth(token))
          .send({ quota: 1 })
      ).status,
    ).toBe(403);
    expect(
      (await request(app).delete(`/api/states/${state.id}`).set(auth(token)))
        .status,
    ).toBe(403);
  });

  it("blocks unapproved panitia divisions but lets mahasiswa browse", async () => {
    const panitiaToken = await createPanitiaToken(DIVISIONS.Anchorhold);
    const mahasiswaToken = signAccessToken({
      sub: crypto.randomUUID(),
      role: "mahasiswa",
      email: "mahasiswa@test.com",
    });

    expect(
      (await request(app).get("/api/states").set(auth(panitiaToken))).status,
    ).toBe(403);
    expect(
      (await request(app).get("/api/states").set(auth(mahasiswaToken))).status,
    ).toBe(200);
  });

  it("limits organisator CRUD to their own organisation", async () => {
    const otherOrganisation = await OrganisasiModel.create({
      namaOrganisasi: "J-CAFE",
    });
    const token = await createOrganisatorToken(otherOrganisation.id);

    const listResponse = await request(app).get("/api/states").set(auth(token));
    expect(listResponse.status).toBe(200);
    expect(listResponse.body).toEqual([]);

    const createResponse = await request(app)
      .post("/api/states")
      .set(auth(token))
      .send({
        organisationId: organisasi.id,
        stateName: "J-Cafe Music",
        quota: 40,
        scheduledAt: "2026-09-03T08:00:00.000Z",
        endsAt: "2026-09-03T12:00:00.000Z",
        location: "D1703",
      });
    expect(createResponse.status).toBe(201);
    expect(createResponse.body.organisationId).toBe(otherOrganisation.id);

    expect(
      (await request(app).get(`/api/states/${state.id}`).set(auth(token)))
        .status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .patch(`/api/states/${state.id}`)
          .set(auth(token))
          .send({ quota: 1 })
      ).status,
    ).toBe(403);
    expect(
      (await request(app).delete(`/api/states/${state.id}`).set(auth(token)))
        .status,
    ).toBe(403);
  });

  it("allows a null quota and returns the session end time", async () => {
    const token = await createPanitiaToken(DIVISIONS.Helmsman);
    const response = await request(app)
      .post("/api/states")
      .set(auth(token))
      .send({
        organisationId: organisasi.id,
        stateName: "Quota TBD",
        quota: null,
        scheduledAt: "2026-09-03T10:20:00.000Z",
        endsAt: "2026-09-03T14:00:00.000Z",
        location: "D1703",
      });

    expect(response.status).toBe(201);
    expect(response.body.quota).toBeNull();
    expect(response.body.endsAt).toBe("2026-09-03T14:00:00.000Z");
  });

  it("stores nullable group links and dress codes", async () => {
    const token = await createPanitiaToken(DIVISIONS.Helmsman);
    const response = await request(app)
      .patch(`/api/states/${state.id}`)
      .set(auth(token))
      .send({
        groupLink: "https://chat.whatsapp.com/example",
        dresscode: "White top and black trousers",
      });

    expect(response.status).toBe(200);
    expect(response.body.groupLink).toBe("https://chat.whatsapp.com/example");
    expect(response.body.dresscode).toBe("White top and black trousers");
  });

  it("accepts Discord group links", async () => {
    const token = await createPanitiaToken(DIVISIONS.Helmsman);
    const response = await request(app)
      .patch(`/api/states/${state.id}`)
      .set(auth(token))
      .send({ groupLink: "https://discord.gg/example" });

    expect(response.status).toBe(200);
    expect(response.body.groupLink).toBe("https://discord.gg/example");
  });

  it("rejects an end time that is not after the start time", async () => {
    const token = await createPanitiaToken(DIVISIONS.Helmsman);
    const response = await request(app)
      .post("/api/states")
      .set(auth(token))
      .send({
        organisationId: organisasi.id,
        stateName: "Invalid Schedule",
        quota: 10,
        scheduledAt: "2026-09-03T14:00:00.000Z",
        endsAt: "2026-09-03T10:20:00.000Z",
        location: "D1703",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("End time must be after start time.");
  });
});
