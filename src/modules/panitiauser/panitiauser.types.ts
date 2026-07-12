export interface PanitiaUser {
  id: string;
  nim: string;
  name: string;
  email: string;
  divisi: string;
  isVerified: boolean;
  acceptedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePanitiaUserInput {
  nim: string;
  name: string;
  email: string;
  password: string;
  divisi: string;
}

export interface UpdatePanitiaUserInput {
  nim?: string;
  name?: string;
  email?: string;
  password?: string;
  divisi?: string;
  isVerified?: boolean;
  acceptedAt?: string | null;
}

export interface PanitiaRegistrationMailPayload {
  userId: string;
}

// Buat email dia keterima apa tidak
export type PanitiaAcceptancePayload = {
  userId: string;
  status: "ACCEPTED" | "REJECTED";  
};