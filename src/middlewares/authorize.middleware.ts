import type { Request, Response, NextFunction } from "express";
import type { Role } from "../modules/auth/auth.types.js";

const authorize = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({ message: "Forbidden." });
      return;
    }
    next();
  };
};

export default authorize;
