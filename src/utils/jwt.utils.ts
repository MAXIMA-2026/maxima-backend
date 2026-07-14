import crypto from "node:crypto";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { TokenPayload } from "../modules/auth/auth.types.js";

const ACCESS_TOKEN_SECRET =
  (process.env.ACCESS_TOKEN_SECRET as string) || "default_access_token_secret";
const REFRESH_TOKEN_SECRET =
  (process.env.REFRESH_TOKEN_SECRET as string) ||
  "default_refresh_token_secret";
const ACCESS_TOKEN_EXPIRES_IN = (process.env.ACCESS_TOKEN_EXPIRES_IN ??
  "15m") as unknown as NonNullable<SignOptions["expiresIn"]>;
const REFRESH_TOKEN_EXPIRES_IN = (process.env.REFRESH_TOKEN_EXPIRES_IN ??
  "7d") as unknown as NonNullable<SignOptions["expiresIn"]>;

const signAccessToken = (payload: TokenPayload): string =>
  jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    jwtid: crypto.randomUUID(),
  });

const signRefreshToken = (payload: TokenPayload): string =>
  jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    jwtid: crypto.randomUUID(),
  });

const verifyAccessToken = (token: string): TokenPayload =>
  jwt.verify(token, ACCESS_TOKEN_SECRET) as TokenPayload;

const verifyRefreshToken = (token: string): TokenPayload =>
  jwt.verify(token, REFRESH_TOKEN_SECRET) as TokenPayload;

const hashRefreshToken = (rawToken: string): string =>
  crypto.createHash("sha256").update(rawToken).digest("hex");

const getTokenExpiry = (token: string): Date => {
  const decoded = jwt.decode(token) as { exp: number };
  return new Date(decoded.exp * 1000);
};

export {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  hashRefreshToken,
  getTokenExpiry,
};
