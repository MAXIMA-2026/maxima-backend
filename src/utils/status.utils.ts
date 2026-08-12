import type { Status } from "../modules/stateregistration/stateregistration.types.js";

const FIFTEEN_MINUTE = 15 * 60 * 1000;

const computeStatus = (
  absenAwal: Date | null,
  absenAkhir: Date | null,
  scheduledAt: Date,
): Status => {
  if (absenAwal === null) return "Tidak Datang";

  const isAwalLate =
    absenAwal.getTime() > scheduledAt.getTime() + FIFTEEN_MINUTE;

  if (absenAkhir === null) {
    return isAwalLate ? "Terlambat Absen Akhir" : "Tidak Absen Akhir";
  }

  return isAwalLate ? "Terlambat" : "Hadir";
};

export { computeStatus };
