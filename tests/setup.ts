import dotenv from "dotenv";
import type { NextFunction, Request, Response } from "express";
import { vi } from "vitest";

dotenv.config();
process.env.DB_NAME = process.env.DB_NAME_TEST;

vi.mock("../src/utils/googleAuth.utils.js", () => ({
  verifyGoogleCredential: vi.fn(async (credential: string) => {
    try {
      return JSON.parse(credential) as {
        googleId: string;
        email: string;
        name: string;
      };
    } catch {
      throw new Error("Invalid test Google credential.");
    }
  }),
}));

vi.mock("../src/middlewares/turnstile.middleware.js", () => ({
  turnstileVerification: vi.fn(
    (_req: Request, _res: Response, next: NextFunction) => next(),
  ),
}));
