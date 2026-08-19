import OrganisasiModel from "../../models/organisasi.model.js";
import OrganisatorUserModel from "../../models/organisatoruser.model.js";
import type {
  CreateOrganisatorUserInput,
  OrganisatorUser,
  UpdateOrganisatorUserInput,
} from "./organisatoruser.types.js";

import type {
  CreateOptions,
  InferAttributes,
  InstanceUpdateOptions,
} from "sequelize";

const toOrganisatorUser = (model: OrganisatorUserModel): OrganisatorUser => ({
  id: model.id,
  nim: model.nim,
  name: model.name,
  namaOrganisasi: model.organisasi.namaOrganisasi,
  email: model.email,
  isVerified: model.isVerified,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
  acceptedAt: model.acceptedAt,
});

const listOrganisatorUsers = async (): Promise<OrganisatorUser[]> => {
  const organisatorUsers = await OrganisatorUserModel.findAll({
    include: [OrganisasiModel],
  });
  return organisatorUsers.map(toOrganisatorUser);
};

const findOrganisatorUserById = async (
  id: string,
): Promise<OrganisatorUser | null> => {
  const organisatorUser = await OrganisatorUserModel.findByPk(id, {
    include: [OrganisasiModel],
  });
  return organisatorUser ? toOrganisatorUser(organisatorUser) : null;
};

const findOrganisatorOrganisationIdById = async (
  id: string,
): Promise<number | null> => {
  const organisator = await OrganisatorUserModel.findByPk(id, {
    attributes: ["organisasiId"],
  });
  return organisator?.organisasiId ?? null;
};

const findOrganisatorUserByNim = async (
  nim: string,
): Promise<OrganisatorUser | null> => {
  const organisatorUser = await OrganisatorUserModel.findOne({
    where: { nim },
    include: [OrganisasiModel],
  });
  return organisatorUser ? toOrganisatorUser(organisatorUser) : null;
};

const findOrganisatorUserByEmail = async (
  email: string,
): Promise<OrganisatorUser | null> => {
  const organisatorUser = await OrganisatorUserModel.findOne({
    where: { email },
    include: [OrganisasiModel],
  });
  return organisatorUser ? toOrganisatorUser(organisatorUser) : null;
};

const createOrganisatorUser = async (
  input: CreateOrganisatorUserInput,
  options?: CreateOptions<InferAttributes<OrganisatorUserModel>>,
): Promise<OrganisatorUser> => {
  const created = await OrganisatorUserModel.create(input, options);
  await created.reload({
    include: [OrganisasiModel],
    transaction: options?.transaction,
  });
  return toOrganisatorUser(created);
};

const updateOrganisatorUser = async (
  id: string,
  data: UpdateOrganisatorUserInput,
  options?: InstanceUpdateOptions,
): Promise<OrganisatorUser | null> => {
  const organisatorUser = await OrganisatorUserModel.findByPk(id, {
    transaction: options?.transaction,
  });

  if (!organisatorUser) return null;

  const { acceptedAt, ...rest } = data;

  await organisatorUser.update(
    {
      ...rest,
      ...(acceptedAt !== undefined
        ? { acceptedAt: acceptedAt === null ? null : new Date(acceptedAt) }
        : {}),
    },
    options,
  );

  await organisatorUser.reload({
    include: [OrganisasiModel],
    transaction: options?.transaction,
  });

  return toOrganisatorUser(organisatorUser);
};

const deleteOrganisatorUser = async (id: string): Promise<boolean> => {
  const deletedCount = await OrganisatorUserModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  createOrganisatorUser,
  deleteOrganisatorUser,
  findOrganisatorUserByEmail,
  findOrganisatorUserById,
  findOrganisatorOrganisationIdById,
  findOrganisatorUserByNim,
  listOrganisatorUsers,
  updateOrganisatorUser,
};
