export interface OrganisatorUser {
  id: string;
  nim: string;
  name: string;
  namaOrganisasi: string;
  email: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  acceptedAt: Date | null;
}

export interface CreateOrganisatorUserInput {
  nim: string;
  name: string;
  organisasiId: number;
  email: string;
  password: string;
}

export interface UpdateOrganisatorUserInput {
  nim?: string;
  name?: string;
  organisasiId?: number;
  email?: string;
  isVerified?: boolean;
  acceptedAt?: string | null;
  password?: string;
}

export interface OrganisatorRegistrationMailPayload {
  userId: string;
}

// Buat email dia keterima apa tidak
export type OrganisatorAcceptancePayload = {
  userId: string;
  userType: "ORGANISATOR" | "PANITIA";
  status: "ACCEPTED" | "REJECTED";  
};