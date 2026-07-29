export interface MahasiswaUser {
  id: string;
  nim: string;
  email: string;
  name: string;
  angkatan: number;
  prodi: string;
  whatsapp: string;
  lineId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMahasiswaUserInput {
  nim: string;
  email: string;
  name: string;
  angkatan: number;
  prodi: string;
  whatsapp: string;
  lineId: string;
  password: string;
}

export interface UpdateMahasiswaUserInput {
  nim?: string;
  email?: string;
  name?: string;
  angkatan?: number;
  prodi?: string;
  whatsapp?: string;
  lineId?: string;
  password?: string;
}

// If typesafe checking is mandatory this could be used but atm im just using userId: string directly for the payload this is optional if the payload that want to be sent to the mailer becomes larger
export interface RegistrationMailPayload {
  userId: string;
}
