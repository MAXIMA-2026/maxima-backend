import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import {
  googleAuthRateLimit,
  passwordLoginRateLimit,
  refreshRateLimit,
  requireTrustedOrigin,
} from "../../middlewares/authSecurity.middleware.js";
import {
  getMe,
  googleAuth,
  login,
  logout,
  refresh,
  updateMyWhatsapp,
} from "./auth.handler.js";

const authRouter = express.Router();

authRouter.post("/login", passwordLoginRateLimit, login);
authRouter.post("/google", googleAuthRateLimit, googleAuth);
authRouter.post("/refresh", refreshRateLimit, requireTrustedOrigin, refresh);
authRouter.post("/logout", requireTrustedOrigin, logout);
authRouter.get("/me", authenticate, authorize("external"), getMe);
authRouter.patch(
  "/me/whatsapp",
  authenticate,
  authorize("external"),
  updateMyWhatsapp,
);

export default authRouter;
