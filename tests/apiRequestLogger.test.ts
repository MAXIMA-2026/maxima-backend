import { sanitizeData } from "../src/middlewares/apiRequestLogger.middleware.js";
import ApiRequestLogModel from "../src/models/apirequestlog.model.js";
import app from "../src/app.js";
import request from "supertest";

describe("API request logger payload sanitization", () => {
  it("redacts credentials recursively without removing safe fields", () => {
    expect(
      sanitizeData({
        email: "person@example.com",
        password: "not-safe-to-store",
        nested: {
          accessToken: "also-not-safe",
          quantity: 2,
        },
      }),
    ).toEqual({
      email: "person@example.com",
      password: "[redacted]",
      nested: {
        accessToken: "[redacted]",
        quantity: 2,
      },
    });
  });

  it("returns a bounded value for oversized payloads", () => {
    expect(
      sanitizeData({
        notes: Array.from({ length: 5 }, () => "a".repeat(4_096)),
      }),
    ).toEqual({
      _truncated: "payload size limit",
    });
  });

  it("persists a sanitized request record after an API response", async () => {
    const response = await request(app)
      .post("/api/audit-log-test")
      .set("User-Agent", "Mozilla/5.0 Chrome/126.0.0.0 Safari/537.36")
      .send({ password: "not-safe-to-store", quantity: 2 });

    expect(response.status).toBe(404);

    await vi.waitFor(async () => {
      const log = await ApiRequestLogModel.findOne({
        where: { endpoint: "/api/audit-log-test" },
        order: [["createdAt", "DESC"]],
      });

      expect(log).not.toBeNull();
      expect(log?.payload).toEqual({
        password: "[redacted]",
        quantity: 2,
      });
      expect(log?.browser).toBe("Chrome 126.0.0.0");
      expect(log?.statusCode).toBe(404);
    });
  });
});
