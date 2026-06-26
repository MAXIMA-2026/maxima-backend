import type {
  CreateOrganisasiInput,
  Organisasi,
  UpdateOrganisasiInput,
} from "./organisasi.types.js";

let nextId = 2;

const organisasis: Organisasi[] = [
  {
    id: 1,
    namaOrganisasi: "MAXIMA",
    createdAt: new Date("2026-05-06T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-05-06T00:00:00.000Z").toISOString(),
  },
];

const listOrganisasi = async (): Promise<Organisasi[]> => {
  return organisasis;
};

const findOrganisasiById = async (id: number): Promise<Organisasi | null> => {
  return organisasis.find((organisasi) => organisasi.id === id) ?? null;
};

const findOrganisasiByNama = async (
  namaOrganisasi: string,
): Promise<Organisasi | null> => {
  return (
    organisasis.find(
      (organisasi) => organisasi.namaOrganisasi === namaOrganisasi,
    ) ?? null
  );
};

const createOrganisasi = async (
  input: CreateOrganisasiInput,
): Promise<Organisasi> => {
  const now = new Date().toISOString();
  const organisasi: Organisasi = {
    id: nextId++,
    namaOrganisasi: input.namaOrganisasi,
    createdAt: now,
    updatedAt: now,
  };
  organisasis.push(organisasi);
  return organisasi;
};

const updateOrganisasi = async (
  id: number,
  data: UpdateOrganisasiInput,
): Promise<Organisasi | null> => {
  const index = organisasis.findIndex((o) => o.id === id);
  if (index === -1) return null;

  organisasis[index] = {
    ...organisasis[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return organisasis[index];
};

const deleteOrganisasi = async (id: number): Promise<boolean> => {
  const index = organisasis.findIndex((o) => o.id === id);
  if (index === -1) return false;

  organisasis.splice(index, 1);
  return true;
};

export {
  findOrganisasiByNama,
  listOrganisasi,
  updateOrganisasi,
  createOrganisasi,
  deleteOrganisasi,
  findOrganisasiById,
};
