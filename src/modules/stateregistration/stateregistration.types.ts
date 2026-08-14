export type Status =
  | "Hadir"
  | "Terlambat"
  | "Tidak Datang"
  | "Tidak Absen Akhir"
  | "Terlambat Absen Akhir";

export interface StateRegistration {
  id: string;
  stateId: number;
  stateName: string;
  mahasiswaUserId: string;
  mahasiswaName: string;
  absenAwal: string | null;
  absenAkhir: string | null;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStateRegistrationInput {
  stateId: number;
  mahasiswaUserId: string;
}

export interface UpdateStateRegistrationInput {
  absenAwal?: string | null;
  absenAkhir?: string | null;
  status?: Status;
}
