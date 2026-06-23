export interface Organisasi {
  id: number;
  namaOrganisasi: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrganisasiInput {
  namaOrganisasi: string;
}

export interface UpdateOrganisasiInput {
  namaOrganisasi?: string;
}
