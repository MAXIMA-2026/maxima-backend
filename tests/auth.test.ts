import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/models/index.js";
import ExternalUserModel from "../src/models/externaluser.model.js";
import MahasiswaUserModel from "../src/models/mahasiswauser.model.js";
import PanitiaUserModel from "../src/models/panitiauser.model.js";
import RefreshTokenModel from "../src/models/refreshtoken.model.js";
import TicketExternal from "../src/models/ticketexternal.model.js";
import TicketInternal from "../src/models/ticketinternal.model.js";
import TicketOrderModel from "../src/models/ticketorder.model.js";

const verifiedPanitia = {
  nim: "11111",
  name: "Budi Panitia",
  email: "budi@panitia.com",
  password: "Password123!",
  divisi: "Dockmaster" as const,
  isVerified: true,
};

const unverifiedPanitia = {
  nim: "22222",
  name: "Citra Pending",
  email: "citra@panitia.com",
  password: "Password123!",
  divisi: "Navigator" as const,
  isVerified: false,
};

const mahasiswaUser = {
  nim: "33333",
  email: "dedi@student.com",
  name: "Dedi Mahasiswa",
  angkatan: 2023,
  prodi: "Informatika",
  whatsapp: "08111111111",
  lineId: "dedi123",
  password: "Password123!",
};

const externalUser = {
  googleId: "google-ext-123",
  email: "external@example.com",
  name: "Eka External",
  whatsapp: "081222333444",
};

const loginAs = (
  email: string,
  password: string,
  turnstileToken: string,
  _role?: string,
) => {
  // Login resolves the account role from the email address; do not submit it.
  void _role;
  return request(app)
    .post("/api/auth/login")
    .send({ email, password, turnstileToken });
};

const getCookie = (res: request.Response): string => {
  const raw = res.headers["set-cookie"];
  const cookies = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return (
    cookies.find(
      (c) =>
        c.startsWith("mainRefreshToken=") || c.startsWith("adminRefreshToken="),
    ) ?? ""
  );
};

describe("Auth API", () => {
  beforeEach(async () => {
    await RefreshTokenModel.destroy({ truncate: true });
    await TicketInternal.destroy({ truncate: true, cascade: true });
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await TicketOrderModel.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.destroy({ truncate: true });
    await MahasiswaUserModel.destroy({ truncate: true, cascade: true });
    await PanitiaUserModel.create(verifiedPanitia);
    await PanitiaUserModel.create(unverifiedPanitia);
    await MahasiswaUserModel.create(mahasiswaUser);
    await ExternalUserModel.create(externalUser);
  });

  afterAll(async () => {
    await sequelize.close();
  });

  // ── Login ──────────────────────────────────────────────────────────────────

  describe("POST /api/auth/login", () => {
    it("returns access token + httpOnly cookie for verified panitia", async () => {
      const res = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toBeTruthy();
      expect(res.body.user.role).toBe("panitia");
      expect(res.body.user.email).toBe(verifiedPanitia.email);
      expect(res.body.user.password).toBeUndefined();

      const cookie = getCookie(res);
      expect(cookie).toBeTruthy();
      expect(cookie).toMatch(/HttpOnly/i);
      expect(cookie).toMatch(/Path=\/api\/auth/i);
    });

    it("rejects wrong password with generic message", async () => {
      const res = await loginAs(
        verifiedPanitia.email,
        "wrongpassword",
        "1x00000000000000000000AA",
        "panitia",
      );
      expect(res.status).toBe(400);
      expect(res.body.message).toBe("Invalid email or password.");
    });

    it("rejects unknown email with generic message", async () => {
      const res = await loginAs(
        "nobody@example.com",
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      expect(res.status).toBe(400);
      expect(res.body.message).toBe("Invalid email or password.");
    });

    it("returns 403 for unverified panitia", async () => {
      const res = await loginAs(
        unverifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      expect(res.status).toBe(403);
      expect(res.body.message).toBe("Account pending verification.");
    });

    it("allows mahasiswa to login without a verification gate", async () => {
      const res = await loginAs(
        mahasiswaUser.email,
        "Password123!",
        "1x00000000000000000000AA",
        "mahasiswa",
      );
      expect(res.status).toBe(200);
      expect(res.body.user.role).toBe("mahasiswa");
    });

    it("rejects missing fields", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ role: "panitia" });
      expect(res.status).toBe(400);
    });
  });

  describe("POST /api/auth/google", () => {
    it("returns 401 for an invalid Google credential", async () => {
      const res = await request(app).post("/api/auth/google").send({
        credential: "not-json",
        turnstileToken: "1x00000000000000000000AA",
      });

      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Invalid or expired Google credential.");
    });

    it("returns access token + httpOnly cookie for a registered external user", async () => {
      const res = await request(app)
        .post("/api/auth/google")
        .send({
          credential: JSON.stringify(externalUser),
          turnstileToken: "1x00000000000000000000AA",
        });

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toBeTruthy();
      expect(res.body.user.role).toBe("external");
      expect(res.body.user.email).toBe(externalUser.email);
      expect(res.body.user.whatsapp).toBe(externalUser.whatsapp);
      expect(res.body.user.password).toBeUndefined();

      const cookie = getCookie(res);
      expect(cookie).toBeTruthy();
      expect(cookie).toMatch(/HttpOnly/i);
      expect(cookie).toMatch(/Path=\/api\/auth/i);
    });

    it("creates and authenticates a first-time external user", async () => {
      const res = await request(app)
        .post("/api/auth/google")
        .send({
          credential: JSON.stringify({
            googleId: "missing-google-id",
            email: "missing@example.com",
            name: "Missing User",
          }),
          turnstileToken: "1x00000000000000000000AA",
        });

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toBeTruthy();
      expect(res.body.user.role).toBe("external");
      expect(res.body.user.whatsapp).toBeNull();
      expect(getCookie(res)).toBeTruthy();

      const created = await ExternalUserModel.findOne({
        where: { googleId: "missing-google-id" },
      });
      expect(created).not.toBeNull();
      expect(created?.whatsapp).toBeNull();
    });

    it("does not create a duplicate account on a later Google sign-in", async () => {
      const credential = JSON.stringify({
        googleId: "returning-google-id",
        email: "returning@example.com",
        name: "Returning User",
      });

      await request(app)
        .post("/api/auth/google")
        .send({ credential, turnstileToken: "1x00000000000000000000AA" });
      const res = await request(app)
        .post("/api/auth/google")
        .send({ credential, turnstileToken: "1x00000000000000000000AA" });

      expect(res.status).toBe(200);
      expect(res.body.user.whatsapp).toBeNull();
      expect(
        await ExternalUserModel.count({
          where: { googleId: "returning-google-id" },
        }),
      ).toBe(1);
    });
  });

  describe("external profile", () => {
    const authenticateExternal = async (user = externalUser) => {
      const res = await request(app)
        .post("/api/auth/google")
        .send({
          credential: JSON.stringify(user),
          turnstileToken: "1x00000000000000000000AA",
        });
      return {
        Authorization: `Bearer ${res.body.accessToken as string}`,
      };
    };

    it("returns the current external user", async () => {
      const authHeader = await authenticateExternal();
      const res = await request(app).get("/api/auth/me").set(authHeader);

      expect(res.status).toBe(200);
      expect(res.body.user.email).toBe(externalUser.email);
      expect(res.body.user.whatsapp).toBe(externalUser.whatsapp);
    });

    it("normalizes and updates the current user's WhatsApp number", async () => {
      const authHeader = await authenticateExternal({
        googleId: "new-profile-google-id",
        email: "new-profile@example.com",
        name: "New Profile",
        whatsapp: "",
      });
      const res = await request(app)
        .patch("/api/auth/me/whatsapp")
        .set(authHeader)
        .send({ whatsapp: "+62 812-3456-7890" });

      expect(res.status).toBe(200);
      expect(res.body.user.whatsapp).toBe("+6281234567890");

      const updated = await ExternalUserModel.findOne({
        where: { googleId: "new-profile-google-id" },
      });
      expect(updated?.whatsapp).toBe("+6281234567890");
    });

    it("requires a country code for a local-format number", async () => {
      const authHeader = await authenticateExternal();
      const res = await request(app)
        .patch("/api/auth/me/whatsapp")
        .set(authHeader)
        .send({ whatsapp: "0812 3456 7890" });

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/country code/i);
    });

    it.each([
      ["Malaysian", "+60 12-345 6789", "+60123456789"],
      ["Singaporean", "+65 8123 4567", "+6581234567"],
    ])(
      "accepts and normalizes an international %s WhatsApp number",
      async (_country, input, expected) => {
        const authHeader = await authenticateExternal();
        const res = await request(app)
          .patch("/api/auth/me/whatsapp")
          .set(authHeader)
          .send({ whatsapp: input });

        expect(res.status).toBe(200);
        expect(res.body.user.whatsapp).toBe(expected);
      },
    );

    it("rejects an invalid WhatsApp number", async () => {
      const authHeader = await authenticateExternal();
      const res = await request(app)
        .patch("/api/auth/me/whatsapp")
        .set(authHeader)
        .send({ whatsapp: "not-a-number" });

      expect(res.status).toBe(400);
    });

    it("requires authentication to read or update the profile", async () => {
      const getRes = await request(app).get("/api/auth/me");
      const patchRes = await request(app)
        .patch("/api/auth/me/whatsapp")
        .send({ whatsapp: "081234567890" });

      expect(getRes.status).toBe(401);
      expect(patchRes.status).toBe(401);
    });

    it("rejects a non-external role", async () => {
      const loginRes = await loginAs(
        mahasiswaUser.email,
        "Password123!",
        "mahasiswa",
        "1x00000000000000000000AA",
      );
      const res = await request(app)
        .patch("/api/auth/me/whatsapp")
        .set("Authorization", `Bearer ${loginRes.body.accessToken as string}`)
        .send({ whatsapp: "081234567890" });

      expect(res.status).toBe(403);
    });
  });

  // ── Refresh ────────────────────────────────────────────────────────────────

  describe("POST /api/auth/refresh", () => {
    it("rejects a refresh request from an untrusted origin", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const res = await request(app)
        .post("/api/auth/refresh")
        .set("Cookie", getCookie(loginRes))
        .set("Origin", "https://malicious.example");

      expect(res.status).toBe(403);
      expect(res.body.message).toBe("Untrusted request origin.");
    });

    it("returns a new access token and rotates the DB row", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const cookie = getCookie(loginRes);
      const oldToken = loginRes.body.accessToken;

      const refreshRes = await request(app)
        .post("/api/auth/refresh")
        .set("Cookie", cookie);

      expect(refreshRes.status).toBe(200);
      expect(refreshRes.body.accessToken).toBeTruthy();
      expect(refreshRes.body.accessToken).not.toBe(oldToken);

      const rows = await RefreshTokenModel.findAll();
      expect(rows).toHaveLength(2);
      const revoked = rows.find((r) => r.revokedAt !== null);
      expect(revoked).toBeDefined();
    });

    it("sets a new portal refresh cookie after refresh", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const refreshRes = await request(app)
        .post("/api/auth/refresh")
        .set("Cookie", getCookie(loginRes));

      const newCookie = getCookie(refreshRes);
      expect(newCookie).toBeTruthy();
      expect(newCookie).not.toBe(getCookie(loginRes));
    });

    it("refreshes each portal session without replacing the other portal cookie", async () => {
      const adminLogin = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
      );
      const mainLogin = await loginAs(
        mahasiswaUser.email,
        "Password123!",
        "1x00000000000000000000AA",
      );
      const adminCookie = getCookie(adminLogin);
      const mainCookie = getCookie(mainLogin);

      const adminRefresh = await request(app)
        .post("/api/auth/refresh")
        .set("X-Auth-Portal", "admin")
        .set("Cookie", [adminCookie, mainCookie]);

      expect(adminRefresh.status).toBe(200);
      const rotatedAdminCookie = getCookie(adminRefresh);
      expect(rotatedAdminCookie).toMatch(/^adminRefreshToken=/);

      const mainRefresh = await request(app)
        .post("/api/auth/refresh")
        .set("X-Auth-Portal", "main")
        .set("Cookie", [rotatedAdminCookie, mainCookie]);

      expect(mainRefresh.status).toBe(200);
      expect(getCookie(mainRefresh)).toMatch(/^mainRefreshToken=/);
    });

    it("rejects a replayed (already rotated) refresh token", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const cookie = getCookie(loginRes);

      await request(app).post("/api/auth/refresh").set("Cookie", cookie);
      const replayRes = await request(app)
        .post("/api/auth/refresh")
        .set("Cookie", cookie);

      expect(replayRes.status).toBe(401);
    });

    it("returns 401 with no cookie", async () => {
      const res = await request(app).post("/api/auth/refresh");
      expect(res.status).toBe(401);
    });

    it("returns 401 with a tampered token", async () => {
      const res = await request(app)
        .post("/api/auth/refresh")
        .set("Cookie", "refreshToken=thisisgarbage");
      expect(res.status).toBe(401);
    });
  });

  // ── Logout ─────────────────────────────────────────────────────────────────

  describe("POST /api/auth/logout", () => {
    it("rejects logout from an untrusted origin", async () => {
      const res = await request(app)
        .post("/api/auth/logout")
        .set("Origin", "https://malicious.example");

      expect(res.status).toBe(403);
    });

    it("revokes the DB row and clears the cookie", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const cookie = getCookie(loginRes);

      const logoutRes = await request(app)
        .post("/api/auth/logout")
        .set("Cookie", cookie);

      expect(logoutRes.status).toBe(200);

      const row = await RefreshTokenModel.findOne({ where: {} });
      expect(row?.revokedAt).not.toBeNull();

      const clearedCookie = getCookie(logoutRes);
      expect(clearedCookie).toMatch(/adminRefreshToken=;|adminRefreshToken=$/);
    });

    it("is idempotent — returns 200 with no cookie", async () => {
      const res = await request(app).post("/api/auth/logout");
      expect(res.status).toBe(200);
    });

    it("is idempotent — returns 200 on double logout", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const cookie = getCookie(loginRes);

      await request(app).post("/api/auth/logout").set("Cookie", cookie);
      const res2 = await request(app)
        .post("/api/auth/logout")
        .set("Cookie", cookie);

      expect(res2.status).toBe(200);
    });
  });

  // ── authenticate middleware ────────────────────────────────────────────────

  describe("authenticate middleware (via PATCH /api/panitiausers/verify/:id)", () => {
    let panitiaId: string;

    beforeEach(async () => {
      const user = await PanitiaUserModel.findOne({
        where: { email: verifiedPanitia.email },
      });
      panitiaId = user!.id;
    });

    it("returns 401 with no Authorization header", async () => {
      const res = await request(app).patch(
        `/api/panitiausers/verify/${panitiaId}`,
      );
      expect(res.status).toBe(401);
    });

    it("returns 401 with a malformed Authorization header", async () => {
      const res = await request(app)
        .patch(`/api/panitiausers/verify/${panitiaId}`)
        .set("Authorization", "NotBearer abc123");
      expect(res.status).toBe(401);
    });

    it("returns 401 with a garbage token", async () => {
      const res = await request(app)
        .patch(`/api/panitiausers/verify/${panitiaId}`)
        .set("Authorization", "Bearer thisisnotatoken");
      expect(res.status).toBe(401);
    });

    it("passes through with a token from a permitted division", async () => {
      const loginRes = await loginAs(
        verifiedPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );

      const res = await request(app)
        .patch(`/api/panitiausers/verify/${panitiaId}`)
        .set("Authorization", `Bearer ${loginRes.body.accessToken}`);

      expect(res.status).toBe(200);
    });
  });

  // ── authorize middleware ───────────────────────────────────────────────────

  describe("authorize middleware (via PATCH /api/panitiausers/verify/:id)", () => {
    let panitiaId: string;

    beforeEach(async () => {
      const user = await PanitiaUserModel.findOne({
        where: { email: verifiedPanitia.email },
      });
      panitiaId = user!.id;
    });

    it("returns 403 when mahasiswa tries a panitia-only route", async () => {
      const loginRes = await loginAs(
        mahasiswaUser.email,
        "Password123!",
        "1x00000000000000000000AA",
        "mahasiswa",
      );

      const res = await request(app)
        .patch(`/api/panitiausers/verify/${panitiaId}`)
        .set("Authorization", `Bearer ${loginRes.body.accessToken}`);

      expect(res.status).toBe(403);
    });
  });

  describe("panitia user list access", () => {
    it("lets every panitia division list users but blocks restricted actions", async () => {
      const cofferPanitia = await PanitiaUserModel.create({
        nim: "coffer-list-access",
        name: "Coffer List Access",
        email: "coffer-list-access@panitia.com",
        password: "Password123!",
        divisi: "Coffer",
        isVerified: true,
      });
      const loginRes = await loginAs(
        cofferPanitia.email,
        "Password123!",
        "1x00000000000000000000AA",
        "panitia",
      );
      const authHeader = {
        Authorization: `Bearer ${loginRes.body.accessToken as string}`,
      };
      const target = await PanitiaUserModel.findOne({
        where: { email: verifiedPanitia.email },
      });

      const [list, update] = await Promise.all([
        request(app).get("/api/panitiausers").set(authHeader),
        request(app)
          .patch(`/api/panitiausers/${target!.id}`)
          .set(authHeader)
          .send({ name: "Should Not Update" }),
      ]);

      expect(list.status).toBe(200);
      expect(update.status).toBe(403);
    });
  });
});
