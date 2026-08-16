import type { Request, Response, NextFunction } from "express";
import type { Role } from "../modules/auth/auth.types.js";
import { Division } from "../constants/division.constants.js";
import { findPanitiaUserById } from "../modules/panitiauser/panitiauser.repo.js";

/**
 * Allow a person with a specific role to use a function.
 *
 * Assumption is always that we already run authenticate on the route
 * @param allowedRoles is an array of roles that's allowed to use a certain route
 */
const authorize = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!allowedRoles.includes(req.user.role)) {
      res.sendStatus(403);
      return;
    }
    next();
  };
};

/**
 * Authorize panitia users according to their division, which is included in Division type
 *
 * @param divisions is the divisions that are allowed to see the route.
 */
export const authorizeDivisi = (divisions: Division[]) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    if (req.user.role !== "panitia") {
      res.sendStatus(403);
      return;
    }
    const roles = await findPanitiaUserById(req.user.id);

    if (!roles || !divisions.includes(roles.divisi)) {
      res.sendStatus(403);
      return;
    }
    next();
  };
};

export const authorizeDivisiOrRole = (
  divisions: Division[],
  additionalRoles: Role[],
) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    if (additionalRoles.includes(req.user.role)) {
      next();
      return;
    }
    await authorizeDivisi(divisions)(req, res, next);
  };
};

export default authorize;
