import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import { turnstileVerification } from "../../middlewares/turnstile.middleware.js";
import {
  googleAuthRateLimit,
  passwordLoginRateLimit,
  refreshRateLimit,
  passwordResetRateLimit,
  requireTrustedOrigin,
} from "../../middlewares/authSecurity.middleware.js";
import {
  getMe,
  googleAuth,
  login,
  logout,
  refresh,
  updateMyWhatsapp,
  requestPasswordReset,
  confirmPasswordReset,
} from "./auth.handler.js";

const authRouter = express.Router();

authRouter.post("/login", turnstileVerification, passwordLoginRateLimit, login);
authRouter.post(
  "/password-reset/request",
  turnstileVerification,
  passwordResetRateLimit,
  requestPasswordReset,
);
authRouter.post(
  "/password-reset/confirm",
  passwordResetRateLimit,
  confirmPasswordReset,
);
authRouter.post(
  "/google",
  turnstileVerification,
  googleAuthRateLimit,
  googleAuth,
);
authRouter.post("/refresh", refreshRateLimit, requireTrustedOrigin, refresh);
authRouter.post("/logout", requireTrustedOrigin, logout);
authRouter.get("/me", authenticate, getMe);
authRouter.patch(
  "/me/whatsapp",
  authenticate,
  authorize("external"),
  updateMyWhatsapp,
);

export default authRouter;
