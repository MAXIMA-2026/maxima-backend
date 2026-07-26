export const DIVISIONS = {
  Admiral: "Admiral", //BPH
  Navigator: "Navigator", //ACARA
  Anchorhold: "Anchorhold", //PERLENGKAPAN
  Signalflare: "Signalflare", //PUBLIKASI
  Flagman: "Flagman", //DEKORASI
  Sentinel: "Sentinel", //KEAMANAN
  Dockmaster: "Dockmaster", //REGISTRASI
  Chronomast: "Chronomast", //DOKUMENTASI
  Treasurehold: "Treasurehold", //FRESH MONEY
  Beaconlight: "Beaconlight", //MEDIA PARTNER
  Helmsman: "Helmsman", //WEBSITE
  Coffer: "Coffer", //SPONSOR
  Chartwork: "Chartwork", //CHARTWORK
} as const;

export type Division = (typeof DIVISIONS)[keyof typeof DIVISIONS];
