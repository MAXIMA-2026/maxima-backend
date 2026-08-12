export interface State {
  id: number;
  namaOrganisasi: string;
  stateName: string;
  logo: string | null;
  description: string | null;
  quota: number;
  scheduledAt: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStateInput {
  organisationId: number;
  stateName: string;
  logo?: string | null;
  description?: string | null;
  quota: number;
  scheduledAt: string;
  location: string;
}

export interface UpdateStateInput {
  organisationId?: number;
  stateName?: string;
  logo?: string | null;
  description?: string | null;
  quota?: number;
  scheduledAt?: string;
  location?: string;
}
