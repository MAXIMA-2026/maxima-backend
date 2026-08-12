import MahasiswaUserModel from "../../models/mahasiswauser.model.js";
import StateModel from "../../models/state.model.js";
import StateRegistrationModel from "../../models/stateregistration.model.js";
import type {
  CreateStateRegistrationInput,
  StateRegistration,
  UpdateStateRegistrationInput,
} from "./stateregistration.types.js";

const toStateRegistration = (
  model: StateRegistrationModel,
): StateRegistration => ({
  id: model.id,
  stateId: model.stateId,
  stateName: model.state.stateName,
  mahasiswaUserId: model.mahasiswaUserId,
  mahasiswaName: model.mahasiswaUser.name,
  absenAwal: model.absenAwal ? model.absenAwal.toISOString() : null,
  absenAkhir: model.absenAkhir ? model.absenAkhir.toISOString() : null,
  status: model.status as StateRegistration["status"],
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listStateRegistrations = async (): Promise<StateRegistration[]> => {
  const registrations = await StateRegistrationModel.findAll({
    include: [StateModel, MahasiswaUserModel],
  });
  return registrations.map(toStateRegistration);
};

const findStateRegistrationById = async (
  id: string,
): Promise<StateRegistration | null> => {
  const registration = await StateRegistrationModel.findByPk(id, {
    include: [StateModel, MahasiswaUserModel],
  });
  return registration ? toStateRegistration(registration) : null;
};

const findStateRegistrationsByStateId = async (
  stateId: number,
): Promise<StateRegistration[]> => {
  const registrations = await StateRegistrationModel.findAll({
    where: { stateId },
    include: [StateModel, MahasiswaUserModel],
  });
  return registrations.map(toStateRegistration);
};

const findStateRegistrationsByMahasiswaUserId = async (
  mahasiswaUserId: string,
): Promise<StateRegistration[]> => {
  const registrations = await StateRegistrationModel.findAll({
    where: { mahasiswaUserId },
    include: [StateModel, MahasiswaUserModel],
  });
  return registrations.map(toStateRegistration);
};

const createStateRegistration = async (
  input: CreateStateRegistrationInput,
): Promise<StateRegistration> => {
  const created = await StateRegistrationModel.create(input);
  await created.reload({ include: [StateModel, MahasiswaUserModel] });
  return toStateRegistration(created);
};

const updateStateRegistration = async (
  id: string,
  data: UpdateStateRegistrationInput,
): Promise<StateRegistration | null> => {
  const registration = await StateRegistrationModel.findByPk(id);
  if (!registration) return null;

  const { absenAwal, absenAkhir, ...rest } = data;
  await registration.update({
    ...rest,
    ...(absenAwal !== undefined
      ? { absenAwal: absenAwal === null ? null : new Date(absenAwal) }
      : {}),
    ...(absenAkhir !== undefined
      ? { absenAkhir: absenAkhir === null ? null : new Date(absenAkhir) }
      : {}),
  });
  await registration.reload({ include: [StateModel, MahasiswaUserModel] });
  return toStateRegistration(registration);
};

const deleteStateRegistration = async (id: string): Promise<boolean> => {
  const deletedCount = await StateRegistrationModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  listStateRegistrations,
  findStateRegistrationById,
  findStateRegistrationsByMahasiswaUserId,
  findStateRegistrationsByStateId,
  createStateRegistration,
  deleteStateRegistration,
  updateStateRegistration,
};
