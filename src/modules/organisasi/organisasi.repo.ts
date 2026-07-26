import OrganisasiModel from "../../models/organisasi.model.js";
import type {
  CreateOrganisasiInput,
  Organisasi,
  UpdateOrganisasiInput,
} from "./organisasi.types.js";

const toOrganisasi = (model: OrganisasiModel): Organisasi => ({
  id: model.id,
  namaOrganisasi: model.namaOrganisasi,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listOrganisasi = async (): Promise<Organisasi[]> => {
  const organisasis = await OrganisasiModel.findAll();
  return organisasis.map(toOrganisasi);
};

const findOrganisasiById = async (id: number): Promise<Organisasi | null> => {
  const organisasi = await OrganisasiModel.findByPk(id);
  return organisasi ? toOrganisasi(organisasi) : null;
};

const findOrganisasiByNama = async (
  namaOrganisasi: string,
): Promise<Organisasi | null> => {
  const organisasi = await OrganisasiModel.findOne({
    where: { namaOrganisasi },
  });
  return organisasi ? toOrganisasi(organisasi) : null;
};

const createOrganisasi = async (
  input: CreateOrganisasiInput,
): Promise<Organisasi> => {
  const created = await OrganisasiModel.create({
    namaOrganisasi: input.namaOrganisasi,
  });
  return toOrganisasi(created);
};

const updateOrganisasi = async (
  id: number,
  data: UpdateOrganisasiInput,
): Promise<Organisasi | null> => {
  const organisasi = await OrganisasiModel.findByPk(id);
  if (!organisasi) return null;

  await organisasi.update(data);
  return toOrganisasi(organisasi);
};

const deleteOrganisasi = async (id: number): Promise<boolean> => {
  const deletedCount = await OrganisasiModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  createOrganisasi,
  deleteOrganisasi,
  findOrganisasiById,
  findOrganisasiByNama,
  listOrganisasi,
  updateOrganisasi,
};
