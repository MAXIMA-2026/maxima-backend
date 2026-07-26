import express from "express";
import request from "supertest";
import { getAllowedOrigins } from "../src/config/frontend.config.js";
import { createAuthRateLimit } from "../src/middlewares/authSecurity.middleware.js";

describe("authentication rate limiting", () => {
  it("returns 429 after the configured number of attempts", async () => {
    const app = express();
    app.post("/auth", createAuthRateLimit(2), (_req, res) => {
      res.status(200).json({ status: "ok" });
    });

    expect((await request(app).post("/auth")).status).toBe(200);
    expect((await request(app).post("/auth")).status).toBe(200);

    const limited = await request(app).post("/auth");
    expect(limited.status).toBe(429);
    expect(limited.body.message).toMatch(/Too many authentication attempts/);
  });
});

describe("frontend origin configuration", () => {
  it("includes both public and admin frontend origins", () => {
    expect(
      getAllowedOrigins({
        FRONTEND_URL: "https://maxima.example",
        ADMIN_FRONTEND_URL: "https://admin.maxima.example",
      }),
    ).toEqual(["https://maxima.example", "https://admin.maxima.example"]);
  });

  it("uses local origins when no frontend is configured", () => {
    expect(getAllowedOrigins({})).toEqual([
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ]);
  });
});
