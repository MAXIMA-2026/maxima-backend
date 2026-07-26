import dotenv from "dotenv";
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
