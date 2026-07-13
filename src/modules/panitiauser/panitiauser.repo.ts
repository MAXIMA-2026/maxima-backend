import type {
  CreatePanitiaUserInput,
  PanitiaUser,
  UpdatePanitiaUserInput,
} from "./panitiauser.types.js";
import PanitiaUserModel from "../../models/panitiauser.model.js";

const toPanitiaUser = (model: PanitiaUserModel): PanitiaUser => ({
  id: model.id,
  nim: model.nim,
  name: model.name,
  email: model.email,
  divisi: model.divisi,
  referralCode: model.referralCode,
  isVerified: model.isVerified,
  acceptedAt: model.acceptedAt ? model.acceptedAt.toISOString() : null,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listPanitiaUsers = async (): Promise<PanitiaUser[]> => {
  const panitiaUsers = await PanitiaUserModel.findAll();
  return panitiaUsers.map(toPanitiaUser);
};

const findPanitiaUserById = async (id: string): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findByPk(id);
  return panitiaUser ? toPanitiaUser(panitiaUser) : null;
};

const findPanitiaUserByNIM = async (
  nim: string,
): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findOne({ where: { nim } });
  return panitiaUser ? toPanitiaUser(panitiaUser) : null;
};

const findPanitiaUserByEmail = async (
  email: string,
): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findOne({ where: { email } });
  return panitiaUser ? toPanitiaUser(panitiaUser) : null;
};

const createPanitiaUser = async (
  input: CreatePanitiaUserInput,
): Promise<PanitiaUser> => {
  const newPanitiaUser = await PanitiaUserModel.create(input);
  return toPanitiaUser(newPanitiaUser);
};

const updatePanitiaUser = async (
  id: string,
  data: UpdatePanitiaUserInput,
): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findByPk(id);
  if (!panitiaUser) return null;

  const { acceptedAt, ...rest } = data;
  await panitiaUser.update({
    ...rest,
    ...(acceptedAt !== undefined
      ? { acceptedAt: acceptedAt === null ? null : new Date(acceptedAt) }
      : {}),
  });
  return toPanitiaUser(panitiaUser);
};

const deletePanitiaUser = async (id: string): Promise<boolean> => {
  const deleteCount = await PanitiaUserModel.destroy({ where: { id } });
  return deleteCount > 0;
};

export {
  listPanitiaUsers,
  findPanitiaUserById,
  findPanitiaUserByNIM,
  findPanitiaUserByEmail,
  createPanitiaUser,
  updatePanitiaUser,
  deletePanitiaUser,
};
