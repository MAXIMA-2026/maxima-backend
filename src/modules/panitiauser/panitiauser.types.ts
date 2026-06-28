export interface PanitiaUser {
  id: string;
  nim: string;
  name: string;
  email: string;
  password: string;
  divisi: string;
  isVerified: boolean;
  acceptedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePanitiaUser {
  nim: string;
  name: string;
  email: string;
  divisi: string;
  password: string;
}

export interface UpdatePanitiaUser {
  nim?: string;
  name?: string;
  email?: string;
  divisi?: string;
  password?: string;
  isVerified?: boolean;
  acceptedAt?: Date | null;
}
