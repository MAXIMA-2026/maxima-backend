export const DIVISIONS = {
  Admiral: "Admiral",
  Navigator: "Navigator",
  Anchorhold: "Anchorhold",
  Signalflare: "Signalflare",
  Flagman: "Flagman",
  Sentinel: "Sentinel",
  Dockmaster: "Dockmaster",
  Chronomast: "Chronomast",
  Treasurehold: "Treasurehold",
  Beaconlight: "Beaconlight",
  Helmsman: "Helmsman",
  Coffer: "Coffer",
  Chartwork: "Chartwork",
} as const;

export type Division = (typeof DIVISIONS)[keyof typeof DIVISIONS];
