export interface PanitiaUser {
  id: string;
  nim: string;
  name: string;
  email: string;
  divisi: string;
  referralCode: string;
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
