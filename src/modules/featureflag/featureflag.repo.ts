import FeatureFlagModel from "../../models/featureflag.model.js";
import { FEATURE_FLAGS, type FeatureFlagKey } from "./featureflag.catalog.js";
import type { FeatureFlag } from "./featureflag.types.js";

const listFeatureFlags = async (): Promise<FeatureFlag[]> => {
  const rows = await FeatureFlagModel.findAll();
  const byKey = new Map(rows.map((row) => [row.key, row]));

  return (Object.keys(FEATURE_FLAGS) as FeatureFlagKey[]).map((key) => {
    const definition = FEATURE_FLAGS[key];
    const row = byKey.get(key);
    return {
      key,
      label: definition.label,
      description: definition.description,
      enabled: row?.enabled ?? definition.defaultEnabled,
      updatedAt: (row?.updatedAt ?? new Date(0)).toISOString(),
    };
  });
};

const isFeatureFlagEnabled = async (key: FeatureFlagKey): Promise<boolean> => {
  const row = await FeatureFlagModel.findByPk(key);
  return row?.enabled ?? FEATURE_FLAGS[key].defaultEnabled;
};

const updateFeatureFlag = async (
  key: FeatureFlagKey,
  enabled: boolean,
): Promise<FeatureFlag> => {
  const definition = FEATURE_FLAGS[key];
  if (enabled === definition.defaultEnabled) {
    await FeatureFlagModel.destroy({ where: { key } });
    return {
      key,
      label: definition.label,
      description: definition.description,
      enabled,
      updatedAt: new Date().toISOString(),
    };
  }

  const [row] = await FeatureFlagModel.upsert({ key, enabled });
  return {
    key,
    label: definition.label,
    description: definition.description,
    enabled: row.enabled,
    updatedAt: row.updatedAt.toISOString(),
  };
};

export { isFeatureFlagEnabled, listFeatureFlags, updateFeatureFlag };
