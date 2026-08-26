import { randomBytes } from "node:crypto";
import { Op, Transaction } from "sequelize";
import MahasiswaUserModel from "../../models/mahasiswauser.model.js";
import OrganisasiModel from "../../models/organisasi.model.js";
import StateModel from "../../models/state.model.js";
import StateRegistrationModel from "../../models/stateregistration.model.js";
import sequelize from "../../models/index.js";
import { enqueueMail } from "../../mail/mailer.queue.js";
import { MailType } from "../../mail/mailer.types.js";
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
  organisationId: model.state.organisationId,
  namaOrganisasi: model.state.organisasi.namaOrganisasi,
  scheduledAt: model.state.scheduledAt.toISOString(),
  endsAt: model.state.endsAt.toISOString(),
  location: model.state.location,
  logoUrl: model.state.logoUrl,
  mahasiswaUserId: model.mahasiswaUserId,
  mahasiswaName: model.mahasiswaUser.name,
  mahasiswaNim: model.mahasiswaUser.nim,
  mahasiswaEmail: model.mahasiswaUser.email,
  mahasiswaProdi: model.mahasiswaUser.prodi,
  stateChangeUsed: model.mahasiswaUser.stateChangeUsed,
  absenAwal: model.absenAwal ? model.absenAwal.toISOString() : null,
  absenAkhir: model.absenAkhir ? model.absenAkhir.toISOString() : null,
  status: model.status as StateRegistration["status"],
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const registrationIncludes = [
  { model: StateModel, include: [OrganisasiModel] },
  MahasiswaUserModel,
];

const buildStateQrPayload = (rawToken: string): string =>
  `MAXIMA2026:state:v1:${rawToken}`;

const extractStateQrToken = (value: string): string => {
  const trimmed = value.trim();
  const prefix = "MAXIMA2026:state:v1:";
  if (trimmed.startsWith(prefix)) return trimmed.slice(prefix.length);
  try {
    return new URL(trimmed).searchParams.get("t") ?? trimmed;
  } catch {
    return trimmed;
  }
};

const listStateRegistrations = async (): Promise<StateRegistration[]> => {
  const registrations = await StateRegistrationModel.findAll({
    include: registrationIncludes,
  });
  return registrations.map(toStateRegistration);
};

const findStateRegistrationById = async (
  id: string,
): Promise<StateRegistration | null> => {
  const registration = await StateRegistrationModel.findByPk(id, {
    include: registrationIncludes,
  });
  return registration ? toStateRegistration(registration) : null;
};

const findStateRegistrationsByStateId = async (
  stateId: number,
): Promise<StateRegistration[]> => {
  const registrations = await StateRegistrationModel.findAll({
    where: { stateId },
    include: registrationIncludes,
  });
  return registrations.map(toStateRegistration);
};

const findStateRegistrationsByMahasiswaUserId = async (
  mahasiswaUserId: string,
): Promise<StateRegistration[]> => {
  const registrations = await StateRegistrationModel.findAll({
    where: { mahasiswaUserId },
    include: registrationIncludes,
  });
  return registrations.map(toStateRegistration);
};

const findStateQrPayloadsByMahasiswaUserId = async (
  mahasiswaUserId: string,
): Promise<Map<string, string>> => {
  const registrations = await StateRegistrationModel.findAll({
    where: { mahasiswaUserId },
    attributes: ["id", "qrToken"],
  });
  return new Map(
    registrations.map((registration) => [
      registration.id,
      buildStateQrPayload(registration.qrToken),
    ]),
  );
};

const findStateRegistrationForScan = async (
  qrToken: string,
  transaction: Transaction,
): Promise<StateRegistrationModel | null> => {
  // PostgreSQL cannot apply FOR UPDATE to the nullable side of the outer
  // joins that Sequelize generates for `registrationIncludes`. Lock the
  // registration row first, then hydrate its associations in the same
  // transaction.
  const registration = await StateRegistrationModel.findOne({
    where: { qrToken: extractStateQrToken(qrToken) },
    transaction,
    lock: transaction.LOCK.UPDATE,
  });
  if (!registration) return null;

  await registration.reload({ include: registrationIncludes, transaction });
  return registration;
};

const findStateRegistrationForVerification = async (
  qrToken: string,
): Promise<StateRegistrationModel | null> =>
  StateRegistrationModel.findOne({
    where: { qrToken: extractStateQrToken(qrToken) },
    include: registrationIncludes,
  });

const createStateRegistration = async (
  input: CreateStateRegistrationInput,
): Promise<StateRegistration> => {
  const created = await StateRegistrationModel.create(input);
  await created.reload({ include: registrationIncludes });
  return toStateRegistration(created);
};

const jakartaDateKey = (date: Date): string => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
};

const createStateRegistrationSelection = async (
  stateIds: number[],
  mahasiswaUserId: string,
): Promise<StateRegistration[]> => {
  return sequelize.transaction(async (transaction) => {
    const mahasiswa = await MahasiswaUserModel.findByPk(mahasiswaUserId, {
      attributes: ["id"],
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!mahasiswa) throw new Error("Mahasiswa not found.");

    const existingRegistrations = await StateRegistrationModel.findAll({
      where: { mahasiswaUserId },
      include: [StateModel],
      transaction,
    });
    if (existingRegistrations.length + stateIds.length > 3) {
      throw new Error("You can register for a maximum of 3 STATE sessions.");
    }

    const existingStateIds = new Set(
      existingRegistrations.map((registration) => registration.stateId),
    );
    if (stateIds.some((stateId) => existingStateIds.has(stateId))) {
      throw new Error("You are already registered for this STATE session.");
    }

    const sortedStateIds = [...stateIds].sort(
      (first, second) => first - second,
    );
    const states = await StateModel.findAll({
      where: { id: { [Op.in]: sortedStateIds } },
      order: [["id", "ASC"]],
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (states.length !== sortedStateIds.length) {
      throw new Error("One or more STATE sessions were not found.");
    }

    const dates = [
      ...existingRegistrations.map((registration) =>
        jakartaDateKey(registration.state.scheduledAt),
      ),
      ...states.map((state) => jakartaDateKey(state.scheduledAt)),
    ];
    if (new Set(dates).size !== dates.length) {
      throw new Error("Choose only one STATE session per day.");
    }

    for (const state of states) {
      if (state.quota === null) continue;
      const registrationCount = await StateRegistrationModel.count({
        where: { stateId: state.id },
        transaction,
      });
      if (registrationCount >= state.quota) {
        throw new Error(`${state.stateName} is already full.`);
      }
    }

    await StateRegistrationModel.bulkCreate(
      sortedStateIds.map((stateId) => ({
        stateId,
        mahasiswaUserId,
        qrToken: randomBytes(32).toString("base64url"),
      })),
      { transaction },
    );

    for (const stateId of sortedStateIds) {
      await enqueueMail(
        {
          type: MailType.STATE_REGISTRATION,
          payload: {
            mahasiswaUserId,
            stateId,
          },
        },
        transaction,
      );
    }

    const registrations = await StateRegistrationModel.findAll({
      where: { mahasiswaUserId },
      include: registrationIncludes,
      transaction,
    });
    return registrations
      .map(toStateRegistration)
      .sort(
        (first, second) =>
          new Date(first.scheduledAt).getTime() -
          new Date(second.scheduledAt).getTime(),
      );
  });
};

const changeStateRegistration = async (
  id: string,
  mahasiswaUserId: string,
): Promise<StateRegistration[]> => {
  return sequelize.transaction(async (transaction) => {
    const mahasiswa = await MahasiswaUserModel.findByPk(mahasiswaUserId, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!mahasiswa) throw new Error("Mahasiswa not found.");
    if (mahasiswa.stateChangeUsed) {
      throw new Error("You have already used your one STATE change.");
    }

    const registration = await StateRegistrationModel.findByPk(id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!registration || registration.mahasiswaUserId !== mahasiswaUserId) {
      throw new Error("State registration not found.");
    }

    await registration.destroy({ transaction });
    await mahasiswa.update({ stateChangeUsed: true }, { transaction });

    const registrations = await StateRegistrationModel.findAll({
      where: { mahasiswaUserId },
      include: registrationIncludes,
      transaction,
    });
    return registrations
      .map(toStateRegistration)
      .sort(
        (first, second) =>
          new Date(first.scheduledAt).getTime() -
          new Date(second.scheduledAt).getTime(),
      );
  });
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
  await registration.reload({ include: registrationIncludes });
  return toStateRegistration(registration);
};

const deleteStateRegistration = async (id: string): Promise<boolean> => {
  const deletedCount = await StateRegistrationModel.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  buildStateQrPayload,
  listStateRegistrations,
  findStateRegistrationById,
  findStateRegistrationsByMahasiswaUserId,
  findStateRegistrationsByStateId,
  findStateRegistrationForScan,
  findStateRegistrationForVerification,
  findStateQrPayloadsByMahasiswaUserId,
  createStateRegistration,
  createStateRegistrationSelection,
  changeStateRegistration,
  deleteStateRegistration,
  updateStateRegistration,
};
