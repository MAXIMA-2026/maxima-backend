import type { Request, Response, NextFunction } from "express";
import { rateLimit } from "express-rate-limit";

const trustedOrigins = new Set(
  process.env.FRONTEND_URL
    ? [process.env.FRONTEND_URL]
    : ["http://localhost:5173", "http://127.0.0.1:5173"],
);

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

const createAuthRateLimit = (max: number) =>
  rateLimit({
    windowMs: 10 * 60 * 1000,
    max,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many authentication attempts. Try again later." },
  });

const passwordLoginRateLimit = createAuthRateLimit(30);
const googleAuthRateLimit = createAuthRateLimit(30);
const refreshRateLimit = createAuthRateLimit(60);

export {
  createAuthRateLimit,
  googleAuthRateLimit,
  passwordLoginRateLimit,
  refreshRateLimit,
  requireTrustedOrigin,
};
