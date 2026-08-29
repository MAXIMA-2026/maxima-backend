import type { Request, Response } from "express";
import { z } from "zod";
import {
  createState as createStateRecord,
  deleteState as deleteStateRecord,
  listStates as listStateRecords,
  updateState as updateStateRecord,
  findStateById,
} from "./states.repo.js";
import { findOrganisatorOrganisationIdById } from "../organisatoruser/organisatoruser.repo.js";
import { uploadStateImageToR2 } from "./state-images.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const nullableMediaUrl = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? null : value),
  z
    .string()
    .trim()
    .max(2048, "Image URL is too long.")
    .refine((value) => URL.canParse(value), "Image URL is invalid.")
    .nullable()
    .optional(),
);

const descriptionSchema = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? null : value),
  z
    .string()
    .trim()
    .refine(
      (value) => value.split(/\s+/).filter(Boolean).length <= 200,
      "Description must not exceed 200 words.",
    )
    .nullable()
    .optional(),
);

const nullableGroupLink = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? null : value),
  z
    .string()
    .trim()
    .max(2048, "Group link is too long.")
    .refine((value) => URL.canParse(value), "Group link is invalid.")
    .refine((value) => {
      if (!URL.canParse(value)) return false;
      const host = new URL(value).hostname.toLowerCase();
      return (
        host === "chat.whatsapp.com" ||
        host === "whatsapp.com" ||
        host === "www.whatsapp.com" ||
        host === "line.me" ||
        host === "www.line.me" ||
        host === "discord.gg" ||
        host === "discord.com" ||
        host === "www.discord.com" ||
        host === "discordapp.com" ||
        host === "www.discordapp.com"
      );
    }, "Group link must be a WhatsApp, LINE, or Discord link.")
    .nullable()
    .optional(),
);

const dresscodeSchema = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? null : value),
  z
    .string()
    .trim()
    .max(500, "Dress code must not exceed 500 characters.")
    .nullable()
    .optional(),
);

const nullableQuotaSchema = z.preprocess(
  (value) =>
    value === undefined || value === null || value === "" ? null : value,
  z.coerce.number().int().min(1, "Quota must be at least 1.").nullable(),
);

const stateFields = {
  organisationId: z.coerce.number().int().min(1).optional(),
  stateName: trimmedRequiredString("State name is required.").pipe(
    z.string().max(120, "State name must not exceed 120 characters."),
  ),
  logoUrl: nullableMediaUrl,
  imageUrl: nullableMediaUrl,
  description: descriptionSchema,
  groupLink: nullableGroupLink,
  dresscode: dresscodeSchema,
  quota: nullableQuotaSchema,
  scheduledAt: z.coerce.date({ message: "Scheduled date is required." }),
  endsAt: z.coerce.date({ message: "End date is required." }),
  location: trimmedRequiredString("Location is required.").pipe(
    z.string().max(160, "Location must not exceed 160 characters."),
  ),
};

const createStateSchema = z
  .object(stateFields)
  .refine((value) => value.endsAt > value.scheduledAt, {
    message: "End time must be after start time.",
    path: ["endsAt"],
  });

const getOrganisatorOrganisationId = async (
  req: Request,
): Promise<number | undefined> => {
  if (req.user.role !== "organisator") return undefined;
  const organisationId = await findOrganisatorOrganisationIdById(req.user.id);
  if (organisationId === null) throw new Error("Organisator not found.");
  return organisationId;
};

const ownsState = async (
  req: Request,
  organisationId: number,
): Promise<boolean> => {
  const ownOrganisationId = await getOrganisatorOrganisationId(req);
  return (
    ownOrganisationId === undefined || ownOrganisationId === organisationId
  );
};

const listStates = async (req: Request, res: Response): Promise<void> => {
  const organisationId = await getOrganisatorOrganisationId(req);
  const states = await listStateRecords(organisationId);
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

    if (!(await ownsState(req, state.organisationId))) {
      res.status(403).json({
        message: "You can only access your organisation's STATE.",
      });
      return;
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
    const ownOrganisationId = await getOrganisatorOrganisationId(req);
    const organisationId = ownOrganisationId ?? input.organisationId;
    if (!organisationId) throw new Error("Organisation ID is required.");
    const state = await createStateRecord({
      organisationId,
      stateName: input.stateName,
      logoUrl: input.logoUrl ?? null,
      imageUrl: input.imageUrl ?? null,
      description: input.description ?? null,
      groupLink: input.groupLink ?? null,
      dresscode: input.dresscode ?? null,
      quota: input.quota,
      scheduledAt: input.scheduledAt.toISOString(),
      endsAt: input.endsAt.toISOString(),
      location: input.location,
    });

    res.status(201).json(state);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const updateStateSchema = z.object(stateFields).partial();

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

    if (!(await ownsState(req, existing.organisationId))) {
      res.status(403).json({
        message: "You can only update your organisation's STATE.",
      });
      return;
    }

    const validationResult = updateStateSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const { scheduledAt, endsAt, organisationId, ...rest } =
      validationResult.data;
    const ownOrganisationId = await getOrganisatorOrganisationId(req);
    const nextScheduledAt = scheduledAt ?? new Date(existing.scheduledAt);
    const nextEndsAt = endsAt ?? new Date(existing.endsAt);
    if (nextEndsAt <= nextScheduledAt) {
      throw new Error("End time must be after start time.");
    }
    const updated = await updateStateRecord(id, {
      ...rest,
      ...(ownOrganisationId === undefined && organisationId !== undefined
        ? { organisationId }
        : {}),
      ...(scheduledAt !== undefined
        ? { scheduledAt: scheduledAt.toISOString() }
        : {}),
      ...(endsAt !== undefined ? { endsAt: endsAt.toISOString() } : {}),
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

    if (!(await ownsState(req, existing.organisationId))) {
      res.status(403).json({
        message: "You can only delete your organisation's STATE.",
      });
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

const uploadStateImage = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!Buffer.isBuffer(req.body))
      throw new Error("An image file is required.");
    const url = await uploadStateImageToR2(
      req.body,
      req.headers["content-type"],
    );
    res.status(201).json({ url });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to upload image.";
    res.status(400).json({ message });
  }
};

export {
  listStates,
  patchState,
  postState,
  deleteState,
  getState,
  uploadStateImage,
};
