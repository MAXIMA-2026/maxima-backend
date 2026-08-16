export interface State {
  id: number;
  organisationId: number;
  namaOrganisasi: string;
  stateName: string;
  logoUrl: string | null;
  imageUrl: string | null;
  description: string | null;
  quota: number;
  registrationCount: number;
  scheduledAt: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStateInput {
  organisationId: number;
  stateName: string;
  logoUrl?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  quota: number;
  scheduledAt: string;
  location: string;
}

export interface UpdateStateInput {
  organisationId?: number;
  stateName?: string;
  logoUrl?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  quota?: number;
  scheduledAt?: string;
  location?: string;
}
