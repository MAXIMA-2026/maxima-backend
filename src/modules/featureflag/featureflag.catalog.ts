export const FEATURE_FLAGS = {
  ticket_purchases: {
    label: "Ticket purchases",
    description: "Allow external users to start or replace ticket purchases.",
    defaultEnabled: true,
  },
  state: {
    label: "STATE",
    description: "Reserved for the future STATE feature.",
    defaultEnabled: false,
  },
} as const;

export type FeatureFlagKey = keyof typeof FEATURE_FLAGS;

export const isFeatureFlagKey = (key: string): key is FeatureFlagKey =>
  key in FEATURE_FLAGS;
