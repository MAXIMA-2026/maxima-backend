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
