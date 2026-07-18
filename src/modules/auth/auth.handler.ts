import type { CookieOptions, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import {
  createRefreshTokenRecord,
  findActiveRefreshTokenByHash,
  findRefreshTokenByHash,
  findUsersByEmail,
  revokeRefreshTokenById,
  roleRequiresVerification,
} from "./auth.repo.js";
import type {
  LoginResponse,
  PasswordLoginRole,
  RefreshResponse,
  TokenPayload,
} from "./auth.types.js";
import { findExternalUserByGoogleId } from "../externaluser/externaluser.repo.js";
import {
  getTokenExpiry,
  hashRefreshToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.utils.js";
import { verifyGoogleCredential } from "../../utils/googleAuth.utils.js";

const REFRESH_TOKEN_COOKIE = "refreshToken";
const REFRESH_TOKEN_COOKIE_PATH = "/api/auth";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const loginSchema = z.object({
  email: z.preprocess(
    (value) =>
      typeof value === "string" ? value.trim().toLowerCase() : (value ?? ""),
    z.email("Email must be a valid email address."),
  ),
  password: trimmedRequiredString("Password is required."),
});

const externalLoginSchema = z.object({
  credential: trimmedRequiredString("Google credential is required."),
});

const buildRefreshCookieOptions = (expires: Date): CookieOptions => ({
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === "true",
  sameSite: "lax",
  path: REFRESH_TOKEN_COOKIE_PATH,
  expires,
});

const issueTokenPair = async (payload: TokenPayload) => {
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  const tokenHash = hashRefreshToken(refreshToken);
  const expiresAt = getTokenExpiry(refreshToken);

  await createRefreshTokenRecord(
    payload.sub,
    payload.role,
    tokenHash,
    expiresAt,
  );

  return { accessToken, refreshToken, expiresAt };
};

const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const validationResult = loginSchema.safeParse(req.body);
    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const { email, password } = validationResult.data;

    const matches = await findUsersByEmail(email);
    if (matches.length === 0) {
      throw new Error("Invalid email or password.");
    }

    if (matches.length > 1) {
      throw new Error(
        "Multiple accounts use this email address. Please contact an administrator.",
      );
    }

    const [{ role, user }] = matches;

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      throw new Error("Invalid email or password.");
    }

    if (roleRequiresVerification(role) && user.isVerified !== true) {
      res.status(403).json({ message: "Account pending verification." });
      return;
    }

    const payload: TokenPayload = { sub: user.id, role, email: user.email };
    const { accessToken, refreshToken, expiresAt } =
      await issueTokenPair(payload);

    res.cookie(
      REFRESH_TOKEN_COOKIE,
      refreshToken,
      buildRefreshCookieOptions(expiresAt),
    );

    const response: LoginResponse = {
      accessToken,
      user: { id: user.id, role, email: user.email, name: user.name },
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const externalLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const validationResult = externalLoginSchema.safeParse(req.body);
    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const { credential } = validationResult.data;
    const googleUser = await verifyGoogleCredential(credential);

    const user = await findExternalUserByGoogleId(googleUser.googleId);
    if (!user) {
      res
        .status(404)
        .json({ message: "External user not found. Register first." });
      return;
    }

    const payload: TokenPayload = {
      sub: user.id,
      role: "external",
      email: user.email,
    };
    const { accessToken, refreshToken, expiresAt } =
      await issueTokenPair(payload);

    res.cookie(
      REFRESH_TOKEN_COOKIE,
      refreshToken,
      buildRefreshCookieOptions(expiresAt),
    );

    const response: LoginResponse = {
      accessToken,
      user: {
        id: user.id,
        role: "external",
        email: user.email,
        name: user.name,
      },
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const refresh = async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.cookies?.[REFRESH_TOKEN_COOKIE];
    if (!token) {
      res.status(401).json({ message: "Refresh token is required." });
      return;
    }

    let payload: TokenPayload;
    try {
      payload = verifyRefreshToken(token);
    } catch {
      res.status(401).json({ message: "Invalid or expired refresh token." });
      return;
    }

    const tokenHash = hashRefreshToken(token);
    const activeRecord = await findActiveRefreshTokenByHash(tokenHash);
    if (!activeRecord) {
      res.status(401).json({ message: "Refresh token is no longer valid." });
      return;
    }

    await revokeRefreshTokenById(activeRecord.id);

    const newPayload: TokenPayload = {
      sub: payload.sub,
      role: payload.role,
      email: payload.email,
    };
    const { accessToken, refreshToken, expiresAt } =
      await issueTokenPair(newPayload);

    res.cookie(
      REFRESH_TOKEN_COOKIE,
      refreshToken,
      buildRefreshCookieOptions(expiresAt),
    );

    const response: RefreshResponse = { accessToken };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const logout = async (req: Request, res: Response): Promise<void> => {
  const token = req.cookies?.[REFRESH_TOKEN_COOKIE];
  if (token) {
    const tokenHash = hashRefreshToken(token);
    const record = await findRefreshTokenByHash(tokenHash);
    if (record) {
      await revokeRefreshTokenById(record.id);
    }
  }

  res.clearCookie(REFRESH_TOKEN_COOKIE, { path: REFRESH_TOKEN_COOKIE_PATH });
  res.status(200).json({ message: "Logged out successfully." });
};

export { externalLogin, login, refresh, logout };
