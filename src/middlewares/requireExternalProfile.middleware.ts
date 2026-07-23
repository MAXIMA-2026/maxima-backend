import type { NextFunction, Request, Response } from "express";
import { findExternalUserById } from "../modules/externaluser/externaluser.repo.js";

const requireExternalProfile = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  if (!req.user || req.user.role !== "external") {
    next();
    return;
  }

  const user = await findExternalUserById(req.user.id);
  if (!user) {
    res.status(404).json({ message: "External user not found." });
    return;
  }

  if (user.whatsapp === null) {
    res.status(403).json({
      code: "WHATSAPP_REQUIRED",
      message: "Add your WhatsApp number to continue.",
    });
    return;
  }

  next();
};

export default requireExternalProfile;
