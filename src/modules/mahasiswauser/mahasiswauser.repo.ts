import MahasiswaUserModel from "../../models/mahasiswauser.model.js";
import type {
  CreateMahasiswaUserInput,
  MahasiswaUser,
  UpdateMahasiswaUserInput,
} from "./mahasiswauser.types.js";

import type { CreateOptions, InferAttributes } from "sequelize";

const toMahasiswaUser = (model: MahasiswaUserModel): MahasiswaUser => ({
  id: model.id,
  nim: model.nim,
  email: model.email,
  name: model.name,
  angkatan: model.angkatan,
  prodi: model.prodi,
  whatsapp: model.whatsapp,
  lineId: model.lineId,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listMahasiswaUsers = async (): Promise<MahasiswaUser[]> => {
  const mahasiswaUsers = await MahasiswaUserModel.findAll();
  return mahasiswaUsers.map(toMahasiswaUser);
};

const findMahasiswaUserById = async (
  id: string,
): Promise<MahasiswaUser | null> => {
  const mahasiswaUser = await MahasiswaUserModel.findByPk(id);
  return mahasiswaUser ? toMahasiswaUser(mahasiswaUser) : null;
};

const findMahasiswaUserByEmail = async (
  email: string,
): Promise<MahasiswaUser | null> => {
  const mahasiswaUser = await MahasiswaUserModel.findOne({ where: { email } });
  return mahasiswaUser ? toMahasiswaUser(mahasiswaUser) : null;
};

const findMahasiswaUserByNim = async (
  nim: string,
): Promise<MahasiswaUser | null> => {
  const mahasiswaUser = await MahasiswaUserModel.findOne({ where: { nim } });
  return mahasiswaUser ? toMahasiswaUser(mahasiswaUser) : null;
};

const createMahasiswaUser = async (
  input: CreateMahasiswaUserInput,
  options?: CreateOptions<InferAttributes<MahasiswaUserModel>>,
): Promise<MahasiswaUser> => {
  const created = await MahasiswaUserModel.create(input, options);
  return toMahasiswaUser(created);
};

const updateMahasiswaUser = async (
  id: string,
  data: UpdateMahasiswaUserInput,
): Promise<MahasiswaUser | null> => {
  const mahasiswaUser = await MahasiswaUserModel.findByPk(id);
  if (!mahasiswaUser) return null;

  await mahasiswaUser.update(data);
  return toMahasiswaUser(mahasiswaUser);
};

const deleteMahasiswaUser = async (id: string): Promise<boolean> => {
  const deletedCount = await MahasiswaUserModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  createMahasiswaUser,
  deleteMahasiswaUser,
  findMahasiswaUserByEmail,
  findMahasiswaUserById,
  findMahasiswaUserByNim,
  listMahasiswaUsers,
  updateMahasiswaUser,
};
