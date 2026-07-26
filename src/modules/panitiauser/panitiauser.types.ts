import type { Division } from "../../constants/division.constants.js";

export interface PanitiaUser {
  id: string;
  nim: string;
  name: string;
  email: string;
  divisi: Division;
  referralCode: string;
  soldTicketsCount: number;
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
  divisi: Division;
}

export interface UpdatePanitiaUserInput {
  nim?: string;
  name?: string;
  email?: string;
  password?: string;
  divisi?: Division;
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