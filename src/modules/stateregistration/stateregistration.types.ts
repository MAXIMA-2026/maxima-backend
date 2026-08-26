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
  organisationId: number;
  namaOrganisasi: string;
  scheduledAt: string;
  endsAt: string;
  location: string;
  logoUrl: string | null;
  qrPayload?: string;
  mahasiswaUserId: string;
  mahasiswaName: string;
  mahasiswaNim: string;
  mahasiswaEmail: string;
  mahasiswaProdi: string;
  stateChangeUsed: boolean;
  absenAwal: string | null;
  absenAkhir: string | null;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStateRegistrationInput {
  stateId: number;
  mahasiswaUserId: string;
  qrToken?: string;
}

export interface UpdateStateRegistrationInput {
  absenAwal?: string | null;
  absenAkhir?: string | null;
  status?: Status;
}
