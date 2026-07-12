import type { Request, Response } from 'express';
import { z } from 'zod';
import {
  createExternalUser as createExternalUserRecord,
  deleteExternalUser as deleteExternalUserRecord,
  findExternalUserByEmail,
  findExternalUserByGoogleId,
  findExternalUserById,
  listExternalUsers as listExternalUserRecords,
  updateExternalUser as updateExternalUserRecord,
} from './externaluser.repo.js';
import type { CreateExternalUserInput } from './externaluser.types.js';
import { MailType } from '../../mail/mailer.types.js';
import { enqueueMail } from '../../mail/mailer.queue.js';

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const createExternalUserSchema = z.object({
  googleId: trimmedRequiredString("Google ID is required."),
  email: z.preprocess(
    (value) =>
      typeof value === "string" ? value.trim().toLowerCase() : (value ?? ""),
    z.email("Email must be a valid email address."),
  ),
  name: trimmedRequiredString("Name is required."),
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

    const input = validationResult.data;
    const existingExternalUserByGoogleId = await findExternalUserByGoogleId(
      input.googleId,
    );

    if (existingExternalUserByGoogleId) {
      throw new Error("Google ID is already registered.");
    }

    const existingExternalUserByEmail = await findExternalUserByEmail(
      input.email,
    );

    if (existingExternalUserByEmail) {
      throw new Error("Email is already registered.");
    }

    const externalUser = await createExternalUserRecord(
      input as CreateExternalUserInput
    );

    await enqueueMail({
      type: MailType.EXTERNAL_REGISTRATION,
      payload: {
        userId: externalUser.id,
      }
    })

    res.status(201).json(externalUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const updateExternalUserSchema = createExternalUserSchema.partial();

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

    if (input.googleId && input.googleId !== existing.googleId) {
      const conflict = await findExternalUserByGoogleId(input.googleId);
      if (conflict) throw new Error("Google ID is already registered.");
    }

    if (input.email && input.email !== existing.email) {
      const conflict = await findExternalUserByEmail(input.email);
      if (conflict) throw new Error("Email is already registered.");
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
      res.status(404).json({ message: 'External user not found.' });
      return;
    }

    await deleteExternalUserRecord(req.params.id);
    res
      .status(200)
      .json({ message: `External user ${existing.name} successfully deleted.` });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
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
