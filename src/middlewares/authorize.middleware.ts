import type { Request, Response, NextFunction } from "express";
import type { Role } from "../modules/auth/auth.types.js";


    /**
     * Allow a person with a specific role to use a function.
     * 
     * Assumption is always that we already run authenticate on the route
     * @param allowedRoles is an array of roles that's allowed to use a certain route
     */
const authorize = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!allowedRoles.includes(req.user.role)) {
      res.sendStatus(403)
      return;
    }
    next();
  };
};

export default authorize;
