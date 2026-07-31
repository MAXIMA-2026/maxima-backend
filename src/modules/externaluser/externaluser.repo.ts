import ExternalUserModel from "../../models/externaluser.model.js";
import type {
  CreateExternalUserInput,
  ExternalUser,
  UpdateExternalUserInput,
} from "./externaluser.types.js";
import type { Transaction } from "sequelize";

const toExternalUser = (model: ExternalUserModel): ExternalUser => ({
  id: model.id,
  googleId: model.googleId,
  email: model.email,
  name: model.name,
  whatsapp: model.whatsapp,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listExternalUsers = async (): Promise<ExternalUser[]> => {
  const externalUsers = await ExternalUserModel.findAll();
  return externalUsers.map(toExternalUser);
};

const findExternalUserById = async (
  id: string,
): Promise<ExternalUser | null> => {
  const externalUser = await ExternalUserModel.findByPk(id);
  return externalUser ? toExternalUser(externalUser) : null;
};

const findExternalUserByEmail = async (
  email: string,
): Promise<ExternalUser | null> => {
  const externalUser = await ExternalUserModel.findOne({ where: { email } });
  return externalUser ? toExternalUser(externalUser) : null;
};

const findExternalUserByGoogleId = async (
  googleId: string,
): Promise<ExternalUser | null> => {
  const externalUser = await ExternalUserModel.findOne({
    where: { googleId },
  });
  return externalUser ? toExternalUser(externalUser) : null;
};

const findOrCreateExternalUser = async (
  input: CreateExternalUserInput,
  options?: { transaction?: Transaction },
): Promise<{ user: ExternalUser; created: boolean }> => {
  const [model, created] = await ExternalUserModel.findOrCreate({
    where: { googleId: input.googleId },
    defaults: {
      googleId: input.googleId,
      email: input.email,
      name: input.name,
      whatsapp: input.whatsapp,
    },
    transaction: options?.transaction,
  });

  return { user: toExternalUser(model), created };
};

const createExternalUser = async (
  input: CreateExternalUserInput,
): Promise<ExternalUser> => {
  const created = await ExternalUserModel.create(input);
  return toExternalUser(created);
};

const updateExternalUser = async (
  id: string,
  data: UpdateExternalUserInput,
): Promise<ExternalUser | null> => {
  const externalUser = await ExternalUserModel.findByPk(id);
  if (!externalUser) return null;

  await externalUser.update(data);
  return toExternalUser(externalUser);
};

const updateExternalUserWhatsapp = async (
  id: string,
  whatsapp: string,
): Promise<ExternalUser | null> => {
  const externalUser = await ExternalUserModel.findByPk(id);
  if (!externalUser) return null;

  await externalUser.update({ whatsapp });
  return toExternalUser(externalUser);
};

const deleteExternalUser = async (id: string): Promise<boolean> => {
  const deletedCount = await ExternalUserModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  createExternalUser,
  deleteExternalUser,
  findExternalUserByEmail,
  findExternalUserByGoogleId,
  findOrCreateExternalUser,
  findExternalUserById,
  listExternalUsers,
  updateExternalUser,
  updateExternalUserWhatsapp,
};
