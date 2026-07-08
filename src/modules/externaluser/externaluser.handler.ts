import type { Request, Response } from "express";
import { z } from "zod";
import {
  createExternalUser as createExternalUserRecord,
  deleteExternalUser as deleteExternalUserRecord,
  findExternalUserByEmail,
  findExternalUserByGoogleId,
  findExternalUserById,
  listExternalUsers as listExternalUserRecords,
  updateExternalUser as updateExternalUserRecord,
} from "./externaluser.repo.js";
import type { CreateExternalUserInput } from "./externaluser.types.js";
import { verifyGoogleCredential } from "../../utils/googleAuth.utils.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const createExternalUserSchema = z.object({
  credential: trimmedRequiredString("Google credential is required."),
  whatsapp: trimmedRequiredString("Whatsapp is required."),
});

const listExternalUsers = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const externalUsers = await listExternalUserRecords();
  res.status(200).json(externalUsers);
};

const getExternalUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const externalUser = await findExternalUserById(req.params.id);

    if (!externalUser) {
      throw new Error("External user not found.");
    }

    res.status(200).json(externalUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(404).json({ message });
  }
};

const postExternalUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const validationResult = createExternalUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

  const { credential, whatsapp } = validationResult.data;
  const googleUser = await verifyGoogleCredential(credential);

  const existingExternalUserByGoogleId = await findExternalUserByGoogleId(
    googleUser.googleId,
  );

  if (existingExternalUserByGoogleId) {
    throw new Error("Google ID is already registered.");
  }

  const existingExternalUserByEmail = await findExternalUserByEmail(
    googleUser.email,
  );

  if (existingExternalUserByEmail) {
    throw new Error("Email is already registered.");
  }

  const externalUser = await createExternalUserRecord({
    googleId: googleUser.googleId,
    email: googleUser.email,
    name: googleUser.name,
    whatsapp,
  });
    res.status(201).json(externalUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const updateExternalUserSchema = z.object({
  whatsapp: trimmedRequiredString("Whatsapp is required.").optional(),
});

const patchExternalUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = updateExternalUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;

    const existing = await findExternalUserById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: "External user not found." });
      return;
    }

    const updated = await updateExternalUserRecord(req.params.id, input);
    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const deleteExternalUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const existing = await findExternalUserById(req.params.id);

    if (!existing) {
      res.status(404).json({ message: "External user not found." });
      return;
    }

    await deleteExternalUserRecord(req.params.id);
    res
      .status(200)
      .json({
        message: `External user ${existing.name} successfully deleted.`,
      });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  deleteExternalUser,
  getExternalUser,
  listExternalUsers,
  patchExternalUser,
  postExternalUser,
};
