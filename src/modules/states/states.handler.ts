import type { Request, Response } from "express";
import { z } from "zod";
import {
  createState as createStateRecord,
  deleteState as deleteStateRecord,
  listStates as listStateRecords,
  updateState as updateStateRecord,
  findStateById,
} from "./states.repo.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const createStateSchema = z.object({
  organisationId: z.coerce
    .number()
    .int()
    .min(1, "Organisation ID is required."),
  stateName: trimmedRequiredString("State name is required."),
  logo: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  quota: z.coerce.number().int().min(1, "Quota must be at least 1."),
  scheduledAt: z.coerce.date({ message: "Scheduled date is required." }),
  location: trimmedRequiredString("Location is required."),
});

const listStates = async (_req: Request, res: Response): Promise<void> => {
  const states = await listStateRecords();
  res.status(200).json(states);
};

const getState = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new Error("Invalid state ID.");
    }

    const state = await findStateById(id);

    if (!state) {
      throw new Error("State not found.");
    }

    res.status(200).json(state);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(404).json({ message });
  }
};

const postState = async (req: Request, res: Response): Promise<void> => {
  try {
    const validationResult = createStateSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;
    const state = await createStateRecord({
      organisationId: input.organisationId,
      stateName: input.stateName,
      logo: input.logo ?? null,
      description: input.description ?? null,
      quota: input.quota,
      scheduledAt: input.scheduledAt.toISOString(),
      location: input.location,
    });

    res.status(201).json(state);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const updateStateSchema = createStateSchema.partial();

const patchState = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new Error("Invalid state ID.");
    }

    const existing = await findStateById(id);
    if (!existing) {
      res.status(404).json({ message: "State not found." });
      return;
    }

    const validationResult = updateStateSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const { scheduledAt, ...rest } = validationResult.data;
    const updated = await updateStateRecord(id, {
      ...rest,
      ...(scheduledAt !== undefined
        ? { scheduledAt: scheduledAt.toISOString() }
        : {}),
    });

    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const deleteState = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new Error("Invalid state ID.");
    }

    const existing = await findStateById(id);
    if (!existing) {
      res.status(404).json({ message: "State not found." });
      return;
    }

    await deleteStateRecord(id);
    res
      .status(200)
      .json({ message: `State ${existing.stateName} successfully deleted.` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

export { listStates, patchState, postState, deleteState, getState };
