import type { Request, Response, NextFunction } from "express";
import { rateLimit } from "express-rate-limit";
import { allowedOrigins } from "../config/frontend.config.js";

const trustedOrigins = new Set(allowedOrigins);

const requireTrustedOrigin = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const origin = req.get("Origin");
  if (origin && !trustedOrigins.has(origin)) {
    res.status(403).json({ message: "Untrusted request origin." });
    return;
  }

  next();
};

/**
 * Emergency switch for high-traffic events. Keep this enabled by default and
 * only set AUTH_RATE_LIMIT_ENABLED=false temporarily in the deployment
 * environment. Turnstile continues to protect the login endpoints.
 */
const isAuthRateLimitEnabled = () =>
  process.env.AUTH_RATE_LIMIT_ENABLED !== "false";

const createAuthRateLimit = (max: number) => {
  if (!isAuthRateLimitEnabled()) {
    return (_req: Request, _res: Response, next: NextFunction): void => next();
  }

  return rateLimit({
    windowMs: 10 * 60 * 1000,
    max,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many authentication attempts. Try again later." },
  });
};

const passwordLoginRateLimit = createAuthRateLimit(30);
const googleAuthRateLimit = createAuthRateLimit(30);
const refreshRateLimit = createAuthRateLimit(60);
const passwordResetRateLimit = createAuthRateLimit(10);

export {
  createAuthRateLimit,
  googleAuthRateLimit,
  passwordLoginRateLimit,
  refreshRateLimit,
  passwordResetRateLimit,
  requireTrustedOrigin,
};
