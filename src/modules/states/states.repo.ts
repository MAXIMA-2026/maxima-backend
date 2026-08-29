import OrganisasiModel from "../../models/organisasi.model.js";
import StateModel from "../../models/state.model.js";
import StateRegistrationModel from "../../models/stateregistration.model.js";
import sequelize from "../../models/index.js";
import type {
  CreateStateInput,
  State,
  UpdateStateInput,
} from "./states.types.js";

const toState = (model: StateModel): State => ({
  id: model.id,
  organisationId: model.organisationId,
  namaOrganisasi: model.organisasi.namaOrganisasi,
  stateName: model.stateName,
  logoUrl: model.logoUrl,
  imageUrl: model.imageUrl,
  description: model.description,
  groupLink: model.groupLink,
  dresscode: model.dresscode,
  quota: model.quota,
  registrationCount: model.statesRegistrations?.length ?? 0,
  scheduledAt: model.scheduledAt.toISOString(),
  endsAt: model.endsAt.toISOString(),
  location: model.location,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const stateIncludes = [
  OrganisasiModel,
  { model: StateRegistrationModel, attributes: ["id"] },
];

const listStates = async (organisationId?: number): Promise<State[]> => {
  const states = await StateModel.findAll({
    ...(organisationId !== undefined ? { where: { organisationId } } : {}),
    include: stateIncludes,
    order: [["scheduledAt", "ASC"]],
  });
  return states.map(toState);
};

const findStateById = async (id: number): Promise<State | null> => {
  const state = await StateModel.findByPk(id, {
    include: stateIncludes,
  });
  return state ? toState(state) : null;
};

const createState = async (input: CreateStateInput): Promise<State> => {
  const created = await StateModel.create({
    organisationId: input.organisationId,
    stateName: input.stateName,
    logoUrl: input.logoUrl ?? null,
    imageUrl: input.imageUrl ?? null,
    description: input.description ?? null,
    groupLink: input.groupLink ?? null,
    dresscode: input.dresscode ?? null,
    quota: input.quota,
    scheduledAt: new Date(input.scheduledAt),
    endsAt: new Date(input.endsAt),
    location: input.location,
  });
  await created.reload({ include: stateIncludes });
  return toState(created);
};

const updateState = async (
  id: number,
  data: UpdateStateInput,
): Promise<State | null> => {
  const state = await StateModel.findByPk(id);
  if (!state) return null;

  const { scheduledAt, endsAt, ...rest } = data;
  await state.update({
    ...rest,
    ...(scheduledAt !== undefined
      ? { scheduledAt: new Date(scheduledAt) }
      : {}),
    ...(endsAt !== undefined ? { endsAt: new Date(endsAt) } : {}),
  });
  await state.reload({ include: stateIncludes });
  return toState(state);
};

const deleteState = async (id: number): Promise<boolean> => {
  return sequelize.transaction(async (transaction) => {
    await StateRegistrationModel.destroy({
      where: { stateId: id },
      transaction,
    });
    const deletedCount = await StateModel.destroy({
      where: { id },
      transaction,
    });
    return deletedCount > 0;
  });
};

export { listStates, createState, deleteState, findStateById, updateState };
