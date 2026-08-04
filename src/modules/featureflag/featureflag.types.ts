import type { FeatureFlagKey } from "./featureflag.catalog.js";

export interface FeatureFlag {
  key: FeatureFlagKey;
  label: string;
  description: string;
  enabled: boolean;
  updatedAt: string;
}
