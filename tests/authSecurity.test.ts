import express from "express";
import request from "supertest";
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
