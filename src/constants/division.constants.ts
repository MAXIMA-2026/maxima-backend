export const DIVISIONS = {
  /** BPH */
  Admiral: "Admiral",
  /** Acara */
  Navigator: "Navigator",
  /** Perlengkapan */
  Anchorhold: "Anchorhold",
  /** Publikasi */
  Signalflare: "Signalflare",
  /** Dekorasi */
  Flagman: "Flagman",
  /** Keamanan */
  Sentinel: "Sentinel",
  /** Registrasi */
  Dockmaster: "Dockmaster",
  /** Dokumentasi */
  Chronomast: "Chronomast",
  /** Fresh Money */
  Treasurehold: "Treasurehold",
  /** Media Partner */
  Beaconlight: "Beaconlight",
  /** Website */
  Helmsman: "Helmsman",
  /** Sponsor */
  Coffer: "Coffer",
  /** Chartwork */
  Chartwork: "Chartwork",
} as const;

export type Division = (typeof DIVISIONS)[keyof typeof DIVISIONS];
