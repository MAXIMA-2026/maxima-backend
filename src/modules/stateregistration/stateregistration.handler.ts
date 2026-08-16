import type { Request, Response } from "express";
import { z } from "zod";
import {
  createStateRegistration as createStateRegistrationRecord,
  deleteStateRegistration as deleteStateRegistrationRecord,
  listStateRegistrations as listStateRegistrationRecords,
  updateStateRegistration as updateStateRegistrationRecord,
  findStateRegistrationById,
  findStateRegistrationsByMahasiswaUserId,
  findStateRegistrationsByStateId,
} from "./stateregistration.repo.js";
import { findStateById } from "../states/states.repo.js";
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
  res.status(200).json(registrations);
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

    const input = validationResult.data;

    const state = await findStateById(input.stateId);
    if (!state) {
      throw new Error("State not found.");
    }

    const mahasiswaUserId = req.user.id;
    const stateRegistrations = await findStateRegistrationsByStateId(
      input.stateId,
    );

    if (state.quota !== null && stateRegistrations.length >= state.quota) {
      throw new Error("State quota is full.");
    }

    const alreadyRegistered = stateRegistrations.find(
      (registration) => registration.mahasiswaUserId === mahasiswaUserId,
    );

    if (alreadyRegistered) {
      throw new Error("Mahasiswa is already registered for this state.");
    }

    const registration = await createStateRegistrationRecord({
      stateId: input.stateId,
      mahasiswaUserId,
    });
    res.status(201).json(registration);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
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
};
