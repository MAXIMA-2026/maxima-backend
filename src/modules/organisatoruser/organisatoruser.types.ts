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
  namaOrganisasi: string;
  email: string;
}

export interface UpdateOrganisatorUserInput {
  nim?: string;
  name?: string;
  namaOrganisasi?: string;
  email?: string;
  isVerified?: boolean;
  acceptedAt?: string | null;
}
