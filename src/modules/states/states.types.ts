export interface State {
  id: number;
  organisationId: number;
  namaOrganisasi: string;
  stateName: string;
  logoUrl: string | null;
  imageUrl: string | null;
  description: string | null;
  groupLink: string | null;
  dresscode: string | null;
  quota: number | null;
  registrationCount: number;
  scheduledAt: string;
  endsAt: string;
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
  groupLink?: string | null;
  dresscode?: string | null;
  quota: number | null;
  scheduledAt: string;
  endsAt: string;
  location: string;
}

export interface UpdateStateInput {
  organisationId?: number;
  stateName?: string;
  logoUrl?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  groupLink?: string | null;
  dresscode?: string | null;
  quota?: number | null;
  scheduledAt?: string;
  endsAt?: string;
  location?: string;
}
