import type { Request, Response } from "express";
import { z } from "zod";
import { isFeatureFlagKey } from "./featureflag.catalog.js";
import { listFeatureFlags, updateFeatureFlag } from "./featureflag.repo.js";

const updateSchema = z.object({ enabled: z.boolean() });

const getFeatureFlags = async (_req: Request, res: Response): Promise<void> => {
  res.status(200).json(await listFeatureFlags());
};

const getFeatureFlagManagement = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  res.status(200).json({ canManage: true });
};

const patchFeatureFlag = async (req: Request, res: Response): Promise<void> => {
  if (!isFeatureFlagKey(req.params.key)) {
    res.status(404).json({ message: "Feature flag not found." });
    return;
  }
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "enabled must be a boolean." });
    return;
  }
  res
    .status(200)
    .json(await updateFeatureFlag(req.params.key, parsed.data.enabled));
};

export { getFeatureFlagManagement, getFeatureFlags, patchFeatureFlag };
