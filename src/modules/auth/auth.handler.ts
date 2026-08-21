import type { CookieOptions, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { createHash, randomBytes } from "node:crypto";
import { UniqueConstraintError } from "sequelize";
import { z } from "zod";
import {
  createRefreshTokenRecord,
  findActiveRefreshTokenByHash,
  findRefreshTokenByHash,
  findUserByRoleAndId,
  findUsersByEmail,
  revokeRefreshTokenById,
  revokeRefreshTokensForUser,
  invalidatePasswordResetTokens,
  createPasswordResetToken,
  findActivePasswordResetToken,
  consumePasswordResetToken,
  updatePasswordByRole,
  roleRequiresVerification,
} from "./auth.repo.js";
import type {
  CurrentAuthenticatedUserResponse,
  CurrentExternalUserResponse,
  GoogleAuthResponse,
  LoginResponse,
  RefreshResponse,
  TokenPayload,
  PasswordLoginRole,
} from "./auth.types.js";
import { findOrCreateExternalUser } from "../externaluser/externaluser.repo.js";
import {
  findExternalUserById,
  updateExternalUserWhatsapp,
} from "../externaluser/externaluser.repo.js";
import {
  getTokenExpiry,
  hashRefreshToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.utils.js";
import { verifyGoogleCredential } from "../../utils/googleAuth.utils.js";

import sequelize from "../../models/index.js";
import { enqueueMail } from "../../mail/mailer.queue.js";
import { MailType } from "../../mail/mailer.types.js";

const REFRESH_TOKEN_COOKIE_PATH = "/api/auth";
const AUTH_PORTAL_HEADER = "x-auth-portal";

type AuthPortal = "admin" | "main";

const refreshTokenCookieNames: Record<AuthPortal, string> = {
  admin: "adminRefreshToken",
  main: "mainRefreshToken",
};

const getPortalForRole = (role: TokenPayload["role"]): AuthPortal =>
  role === "panitia" || role === "organisator" ? "admin" : "main";

const getRequestedPortal = (req: Request): AuthPortal | null => {
  const portal = req.get(AUTH_PORTAL_HEADER);
  if (portal === "admin" || portal === "main") return portal;

  return null;
};

const getPasswordRolesForPortal = (portal: AuthPortal): PasswordLoginRole[] =>
  portal === "main" ? ["mahasiswa"] : ["panitia", "organisator"];

const hashPasswordResetToken = (token: string): string =>
  createHash("sha256").update(token).digest("hex");

const buildPasswordResetUrl = (portal: AuthPortal, token: string): string => {
  const origin =
    portal === "main"
      ? process.env.FRONTEND_URL
      : process.env.ADMIN_FRONTEND_URL;
  if (!origin) throw new Error("Password reset portal URL is not configured.");
  return new URL(
    `/reset-password?token=${encodeURIComponent(token)}`,
    origin,
  ).toString();
};

const getRefreshTokenFromRequest = (
  req: Request,
): { cookieName: string; token: string } | null => {
  const portal = getRequestedPortal(req);
  if (portal) {
    const cookieName = refreshTokenCookieNames[portal];
    const token = req.cookies?.[cookieName];
    return token ? { cookieName, token } : null;
  }

  // This fallback keeps a session usable for one portal during a rolling
  // deployment. Once both portal cookies are present, the client must state
  // which session it is operating on so it cannot affect the other one.
  const cookies = Object.values(refreshTokenCookieNames)
    .map((cookieName) => ({ cookieName, token: req.cookies?.[cookieName] }))
    .filter((cookie): cookie is { cookieName: string; token: string } =>
      Boolean(cookie.token),
    );

  return cookies.length === 1 ? cookies[0] : null;
};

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

const googleAuthSchema = z.object({
  credential: trimmedRequiredString("Google credential is required."),
});

const whatsappSchema = z.object({
  whatsapp: z
    .string()
    .trim()
    .min(1, "WhatsApp number is required.")
    .regex(/^[+\d\s()-]+$/, "WhatsApp number contains invalid characters."),
});

const passwordResetRequestSchema = z.object({
  email: z.preprocess(
    (value) =>
      typeof value === "string" ? value.trim().toLowerCase() : (value ?? ""),
    z.email("Email must be a valid email address."),
  ),
});
const passwordResetConfirmSchema = z.object({
  token: z.string().min(32, "Invalid password reset token."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const normalizeWhatsapp = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  const normalized = `+${digits}`;

  if (!/^\+[1-9]\d{7,14}$/.test(normalized)) {
    throw new Error("WhatsApp number must include a valid country code.");
  }

  return normalized;
};

const toCurrentExternalUserResponse = (
  user: NonNullable<Awaited<ReturnType<typeof findExternalUserById>>>,
): CurrentExternalUserResponse => ({
  user: {
    id: user.id,
    role: "external",
    email: user.email,
    name: user.name,
    whatsapp: user.whatsapp,
  },
});

const cookieSecure = process.env.COOKIE_SECURE === "true";

const buildRefreshCookieOptions = (expires: Date): CookieOptions => ({
  httpOnly: true,
  secure: cookieSecure,
  sameSite: "lax",
  path: REFRESH_TOKEN_COOKIE_PATH,
  expires,
});

const buildRefreshCookieClearOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: cookieSecure,
  sameSite: "lax",
  path: REFRESH_TOKEN_COOKIE_PATH,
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
      refreshTokenCookieNames[getPortalForRole(role)],
      refreshToken,
      buildRefreshCookieOptions(expiresAt),
    );

    const response: LoginResponse = {
      accessToken,
      user: {
        id: user.id,
        role,
        email: user.email,
        name: user.name,
        ...(role === "panitia" && { division: user.division }),
      },
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const googleAuth = async (req: Request, res: Response): Promise<void> => {
  const validationResult = googleAuthSchema.safeParse(req.body);
  if (!validationResult.success) {
    res.status(400).json({
      message:
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
    });
    return;
  }

  let googleUser;
  try {
    googleUser = await verifyGoogleCredential(validationResult.data.credential);
  } catch {
    res.status(401).json({ message: "Invalid or expired Google credential." });
    return;
  }

  try {
    const user = await sequelize.transaction(async (t) => {
      const { user, created } = await findOrCreateExternalUser(
        {
          googleId: googleUser.googleId,
          email: googleUser.email,
          name: googleUser.name,
          whatsapp: null,
        },
        { transaction: t },
      );

      if (created) {
        await enqueueMail(
          {
            type: MailType.EXTERNAL_REGISTRATION,
            payload: { userId: user.id },
          },
          t,
        );
      }

      return user;
    });

    const payload: TokenPayload = {
      sub: user.id,
      role: "external",
      email: user.email,
    };
    const { accessToken, refreshToken, expiresAt } =
      await issueTokenPair(payload);

    res.cookie(
      refreshTokenCookieNames.main,
      refreshToken,
      buildRefreshCookieOptions(expiresAt),
    );

    const response: GoogleAuthResponse = {
      accessToken,
      user: {
        id: user.id,
        role: "external",
        email: user.email,
        name: user.name,
        whatsapp: user.whatsapp,
      },
    };
    res.status(200).json(response);
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      res.status(409).json({
        message: "Google account conflicts with an existing account.",
      });
      return;
    }

    res.status(500).json({ message: "Unable to authenticate with Google." });
  }
};

const getMe = async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthenticated." });
    return;
  }

  switch (req.user.role) {
    case "external": {
      const user = await findExternalUserById(req.user.id);
      if (!user) {
        res.status(404).json({ message: "External user not found." });
        return;
      }

      res.status(200).json(toCurrentExternalUserResponse(user));
      return;
    }

    case "panitia":
    case "mahasiswa":
    case "organisator": {
      const user = await findUserByRoleAndId(req.user.role, req.user.id);
      if (!user) {
        res.sendStatus(404);
        return;
      }

      const response: CurrentAuthenticatedUserResponse = {
        user: {
          id: user.id,
          role: req.user.role,
          email: user.email,
          name: user.name,
          ...(req.user.role === "panitia" && { division: user.division }),
        },
      };
      res.status(200).json(response);
      return;
    }
  }
};

const updateMyWhatsapp = async (req: Request, res: Response): Promise<void> => {
  if (!req.user || req.user.role !== "external") {
    res.status(403).json({ message: "Forbidden." });
    return;
  }

  try {
    const validationResult = whatsappSchema.safeParse(req.body);
    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const whatsapp = normalizeWhatsapp(validationResult.data.whatsapp);
    const user = await updateExternalUserWhatsapp(req.user.id, whatsapp);
    if (!user) {
      res.status(404).json({ message: "External user not found." });
      return;
    }

    res.status(200).json(toCurrentExternalUserResponse(user));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const refresh = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshCookie = getRefreshTokenFromRequest(req);
    if (!refreshCookie) {
      res.status(401).json({ message: "Refresh token is required." });
      return;
    }

    const { cookieName, token } = refreshCookie;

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

    res.cookie(cookieName, refreshToken, buildRefreshCookieOptions(expiresAt));

    const response: RefreshResponse = { accessToken };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const logout = async (req: Request, res: Response): Promise<void> => {
  const refreshCookie = getRefreshTokenFromRequest(req);
  if (refreshCookie) {
    const { cookieName, token } = refreshCookie;
    const tokenHash = hashRefreshToken(token);
    const record = await findRefreshTokenByHash(tokenHash);
    if (record) {
      await revokeRefreshTokenById(record.id);
    }
    res.clearCookie(cookieName, buildRefreshCookieClearOptions());
  }
  res.status(200).json({ message: "Logged out successfully." });
};

const requestPasswordReset = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const parsed = passwordResetRequestSchema.safeParse(req.body);
  const portal = getRequestedPortal(req);
  if (!parsed.success || !portal) {
    res
      .status(400)
      .json({
        message: parsed.success
          ? "Auth portal is required."
          : (parsed.error.issues[0]?.message ?? "Invalid request body."),
      });
    return;
  }
  try {
    const users = await findUsersByEmail(parsed.data.email);
    const eligible = users.filter(({ role }) =>
      getPasswordRolesForPortal(portal).includes(role),
    );
    for (const { role, user } of eligible) {
      const token = randomBytes(32).toString("base64url");
      await sequelize.transaction(async (transaction) => {
        await invalidatePasswordResetTokens(user.id, role, transaction);
        await createPasswordResetToken(
          user.id,
          role,
          hashPasswordResetToken(token),
          new Date(Date.now() + 60 * 60 * 1000),
          transaction,
        );
        await enqueueMail(
          {
            type: MailType.FORGOT_PASSWORD,
            payload: {
              email: user.email,
              resetUrl: buildPasswordResetUrl(portal, token),
            },
          },
          transaction,
        );
      });
    }
  } catch (error) {
    console.error("Unable to enqueue password reset email.", error);
  }
  res
    .status(202)
    .json({
      message:
        "If an eligible account exists, a password reset link has been sent.",
    });
};

const confirmPasswordReset = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const parsed = passwordResetConfirmSchema.safeParse(req.body);
  const portal = getRequestedPortal(req);
  if (!parsed.success || !portal) {
    res
      .status(400)
      .json({
        message: parsed.success
          ? "Auth portal is required."
          : (parsed.error.issues[0]?.message ?? "Invalid request body."),
      });
    return;
  }
  const token = await findActivePasswordResetToken(
    hashPasswordResetToken(parsed.data.token),
  );
  if (!token || !getPasswordRolesForPortal(portal).includes(token.userType)) {
    res
      .status(400)
      .json({ message: "This password reset link is invalid or expired." });
    return;
  }
  await sequelize.transaction(async (transaction) => {
    await updatePasswordByRole(
      token.userType,
      token.userId,
      parsed.data.password,
      transaction,
    );
    await consumePasswordResetToken(token.id, transaction);
    await revokeRefreshTokensForUser(token.userId, token.userType, transaction);
  });
  res
    .status(200)
    .json({
      message:
        "Password reset successful. Please sign in with your new password.",
    });
};

export {
  getMe,
  googleAuth,
  login,
  logout,
  refresh,
  updateMyWhatsapp,
  requestPasswordReset,
  confirmPasswordReset,
};
