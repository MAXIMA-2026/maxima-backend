import type { Request, Response } from "express";
import { z } from "zod";
import {
  createStateRegistrationSelection,
  changeStateRegistration as changeStateRegistrationRecord,
  deleteStateRegistration as deleteStateRegistrationRecord,
  listStateRegistrations as listStateRegistrationRecords,
  updateStateRegistration as updateStateRegistrationRecord,
  findStateRegistrationById,
  findStateRegistrationsByMahasiswaUserId,
  findStateRegistrationsByStateId,
  findStateRegistrationForScan,
  findStateRegistrationForVerification,
  findStateQrPayloadsByMahasiswaUserId,
} from "./stateregistration.repo.js";
import sequelize from "../../models/index.js";
import { findStateById } from "../states/states.repo.js";
import { findOrganisatorOrganisationIdById } from "../organisatoruser/organisatoruser.repo.js";
import { computeStatus } from "../../utils/status.utils.js";
import type { Status } from "./stateregistration.types.js";

const statusEnum = z.enum([
  "Hadir",
  "Terlambat",
  "Tidak Datang",
  "Tidak Absen Akhir",
  "Terlambat Absen Akhir",
]);

const createStateRegistrationSchema = z.object({
  stateId: z.coerce.number().int().min(1, "State ID is required."),
});

const createStateRegistrationSelectionSchema = z.object({
  stateIds: z
    .array(z.coerce.number().int().min(1))
    .min(1, "Choose at least one STATE session.")
    .max(3, "You can register for a maximum of 3 STATE sessions.")
    .refine((stateIds) => new Set(stateIds).size === stateIds.length, {
      message: "STATE selections must be unique.",
    }),
});

const updateStateRegistrationSchema = z.object({
  absenAwal: z
    .preprocess(
      (value) => (value === null || value === "" ? null : value),
      z.coerce.date().nullable().optional(),
    )
    .optional(),
  absenAkhir: z
    .preprocess(
      (value) => (value === null || value === "" ? null : value),
      z.coerce.date().nullable().optional(),
    )
    .optional(),
  status: statusEnum.optional(),
});

const idParamSchema = z.object({
  id: z.string().uuid("ID must be a valid UUID."),
});

const getValidationMessage = (error: z.ZodError): string => {
  return error.issues[0]?.message ?? "Invalid request.";
};

const listStateRegistrations = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const registrations = await listStateRegistrationRecords();
  res.status(200).json(registrations);
};

const listMyStateRegistrations = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const registrations = await findStateRegistrationsByMahasiswaUserId(
    req.user.id,
  );
  const qrPayloads = await findStateQrPayloadsByMahasiswaUserId(req.user.id);
  res.status(200).json(
    registrations.map((registration) => ({
      ...registration,
      qrPayload: qrPayloads.get(registration.id),
    })),
  );
};

const scanStateRegistrationSchema = z.object({
  token: z.string().trim().min(1, "QR token is required."),
  stateId: z.coerce.number().int().positive("Sesi STATE harus dipilih."),
});

const ensureRegistrationCanBeScanned = (
  registration: NonNullable<
    Awaited<ReturnType<typeof findStateRegistrationForVerification>>
  >,
  stateId: number,
): "awal" | "akhir" => {
  if (registration.stateId !== stateId) {
    throw new Error(
      "Mahasiswa ini tidak terdaftar pada sesi STATE yang dipilih.",
    );
  }

  const now = new Date();
  const startsAt = registration.state.scheduledAt.getTime() - 30 * 60 * 1000;
  const expiresAt = registration.state.endsAt.getTime() + 15 * 60 * 1000;
  if (now.getTime() < startsAt || now.getTime() > expiresAt) {
    throw new Error("QR STATE belum aktif atau sudah melewati masa berlaku.");
  }

  if (registration.absenAkhir) {
    throw new Error("Mahasiswa ini sudah absen akhir.");
  }

  return registration.absenAwal ? "akhir" : "awal";
};

const stateScanResponse = (
  registration: NonNullable<
    Awaited<ReturnType<typeof findStateRegistrationForVerification>>
  >,
  attendance: "awal" | "akhir",
  status: string,
  action: string,
) => ({
  action,
  attendance,
  status,
  mahasiswa: {
    name: registration.mahasiswaUser.name,
    nim: registration.mahasiswaUser.nim,
    email: registration.mahasiswaUser.email,
  },
  state: {
    id: registration.stateId,
    name: registration.state.stateName,
    organisation: registration.state.organisasi.namaOrganisasi,
    location: registration.state.location,
  },
  absenAwal: registration.absenAwal,
  absenAkhir: registration.absenAkhir,
});

const verifyStateRegistrationScan = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { token, stateId } = scanStateRegistrationSchema.parse(req.body);
    const registration = await findStateRegistrationForVerification(token);
    if (!registration) throw new Error("QR STATE tidak valid.");

    const attendance = ensureRegistrationCanBeScanned(registration, stateId);
    res
      .status(200)
      .json(
        stateScanResponse(
          registration,
          attendance,
          registration.status,
          "QR STATE berhasil diverifikasi.",
        ),
      );
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const scanStateRegistration = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { token, stateId } = scanStateRegistrationSchema.parse(req.body);
    const result = await sequelize.transaction(async (transaction) => {
      const registration = await findStateRegistrationForScan(
        token,
        transaction,
      );
      if (!registration) throw new Error("QR STATE tidak valid.");
      const scanType = ensureRegistrationCanBeScanned(registration, stateId);
      const now = new Date();
      await registration.update(
        scanType === "awal" ? { absenAwal: now } : { absenAkhir: now },
        { transaction },
      );
      const status = computeStatus(
        registration.absenAwal,
        registration.absenAkhir,
        registration.state.scheduledAt,
      );
      await registration.update({ status }, { transaction });
      return { registration, scanType, status };
    });

    res
      .status(200)
      .json(
        stateScanResponse(
          result.registration,
          result.scanType,
          result.status,
          result.scanType === "awal"
            ? "Absen awal berhasil dicatat."
            : "Absen akhir berhasil dicatat.",
        ),
      );
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const listStateRegistrationsByState = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const stateId = Number(req.params.id);
  if (!Number.isInteger(stateId) || stateId < 1) {
    res.status(400).json({ message: "Invalid state ID." });
    return;
  }

  const state = await findStateById(stateId);
  if (!state) {
    res.status(404).json({ message: "State not found." });
    return;
  }

  if (req.user.role === "organisator") {
    const organisationId = await findOrganisatorOrganisationIdById(req.user.id);
    if (organisationId === null || state.organisationId !== organisationId) {
      res.status(403).json({
        message:
          "You can only access registrations for your organisation's STATE.",
      });
      return;
    }
  }

  const registrations = await findStateRegistrationsByStateId(stateId);
  res.status(200).json(registrations);
};

const getStateRegistration = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const registration = await findStateRegistrationById(id);

    if (!registration) {
      res.status(404).json({ message: "State registration not found." });
      return;
    }

    res.status(200).json(registration);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

const postStateRegistration = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = createStateRegistrationSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const registrations = await createStateRegistrationSelection(
      [validationResult.data.stateId],
      req.user.id,
    );
    const registration = registrations.find(
      (item) => item.stateId === validationResult.data.stateId,
    );
    res.status(201).json(registration);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const postStateRegistrationSelection = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = createStateRegistrationSelectionSchema.safeParse(
      req.body,
    );
    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const registrations = await createStateRegistrationSelection(
      validationResult.data.stateIds,
      req.user.id,
    );
    res.status(201).json(registrations);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const changeMyStateRegistration = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const registrations = await changeStateRegistrationRecord(id, req.user.id);
    res.status(200).json(registrations);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const patchStateRegistration = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const existing = await findStateRegistrationById(id);
    if (!existing) {
      res.status(404).json({ message: "State registration not found." });
      return;
    }

    const validationResult = updateStateRegistrationSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const { absenAwal, absenAkhir, ...rest } = validationResult.data;

    let statusOverride: Status | undefined;

    if (absenAwal !== undefined || absenAkhir !== undefined) {
      const resolvedAwal: Date | null =
        absenAwal !== undefined
          ? (absenAwal ?? null)
          : existing.absenAwal
            ? new Date(existing.absenAwal)
            : null;

      const resolvedAkhir: Date | null =
        absenAkhir !== undefined
          ? (absenAkhir ?? null)
          : existing.absenAkhir
            ? new Date(existing.absenAkhir)
            : null;

      const state = await findStateById(existing.stateId);
      statusOverride = computeStatus(
        resolvedAwal,
        resolvedAkhir,
        state ? new Date(state.scheduledAt) : new Date(),
      );
    }

    const updated = await updateStateRegistrationRecord(id, {
      ...rest,
      ...(absenAwal !== undefined
        ? { absenAwal: absenAwal ? absenAwal.toISOString() : null }
        : {}),
      ...(absenAkhir !== undefined
        ? { absenAkhir: absenAkhir ? absenAkhir.toISOString() : null }
        : {}),
      ...(statusOverride !== undefined ? { status: statusOverride } : {}),
    });

    res.status(200).json(updated);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const patchStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const existing = await findStateRegistrationById(id);
    if (!existing) {
      res.status(404).json({ message: "State registration not found." });
      return;
    }

    const statusSchema = z.object({
      status: statusEnum,
    });

    const validationResult = statusSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(getValidationMessage(validationResult.error));
    }

    const updated = await updateStateRegistrationRecord(id, {
      status: validationResult.data.status,
    });

    res.status(200).json(updated);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : error instanceof Error
          ? error.message
          : "Unknown error.";
    res.status(400).json({ message });
  }
};

const deleteStateRegistration = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const existing = await findStateRegistrationById(id);

    if (!existing) {
      res.status(404).json({ message: "State registration not found." });
      return;
    }

    await deleteStateRegistrationRecord(id);
    res
      .status(200)
      .json({ message: "State registration successfully deleted." });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? getValidationMessage(error)
        : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  patchStateRegistration,
  patchStatus,
  deleteStateRegistration,
  getStateRegistration,
  listMyStateRegistrations,
  listStateRegistrations,
  listStateRegistrationsByState,
  postStateRegistration,
  postStateRegistrationSelection,
  changeMyStateRegistration,
  verifyStateRegistrationScan,
  scanStateRegistration,
};
