import OrganisasiModel from "../../models/organisasi.model.js";
import StateModel from "../../models/state.model.js";
import type {
  CreateStateInput,
  State,
  UpdateStateInput,
} from "./states.types.js";

const toState = (model: StateModel): State => ({
  id: model.id,
  namaOrganisasi: model.organisasi.namaOrganisasi,
  stateName: model.stateName,
  logo: model.logo,
  description: model.description,
  quota: model.quota,
  scheduledAt: model.scheduledAt.toISOString(),
  location: model.location,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listStates = async (): Promise<State[]> => {
  const states = await StateModel.findAll({
    include: [OrganisasiModel],
  });
  return states.map(toState);
};

const findStateById = async (id: number): Promise<State | null> => {
  const state = await StateModel.findByPk(id, {
    include: [OrganisasiModel],
  });
  return state ? toState(state) : null;
};

const createState = async (input: CreateStateInput): Promise<State> => {
  const created = await StateModel.create({
    organisationId: input.organisationId,
    stateName: input.stateName,
    logo: input.logo ?? null,
    description: input.description ?? null,
    quota: input.quota,
    scheduledAt: new Date(input.scheduledAt),
    location: input.location,
  });
  await created.reload({ include: [OrganisasiModel] });
  return toState(created);
};

const updateState = async (
  id: number,
  data: UpdateStateInput,
): Promise<State | null> => {
  const state = await StateModel.findByPk(id);
  if (!state) return null;

  const { scheduledAt, ...rest } = data;
  await state.update({
    ...rest,
    ...(scheduledAt !== undefined
      ? { scheduledAt: new Date(scheduledAt) }
      : {}),
  });
  await state.reload({ include: [OrganisasiModel] });
  return toState(state);
};

const deleteState = async (id: number): Promise<boolean> => {
  const deletedCount = await StateModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  listStates,
  createState,
  deleteState,
  findStateById,
  updateState,
};
