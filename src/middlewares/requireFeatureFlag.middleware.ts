import type { NextFunction, Request, Response } from "express";
import { isFeatureFlagEnabled } from "../modules/featureflag/featureflag.repo.js";
import type { FeatureFlagKey } from "../modules/featureflag/featureflag.catalog.js";

const requireFeatureFlag =
  (key: FeatureFlagKey) =>
  async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (await isFeatureFlagEnabled(key)) {
      next();
      return;
    }
    res.status(403).json({ message: "This feature is currently unavailable." });
  };

export default requireFeatureFlag;
