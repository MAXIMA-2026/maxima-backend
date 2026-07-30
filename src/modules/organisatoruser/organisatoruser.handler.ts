import type { Request, Response } from "express";
import { z } from "zod";
import { findOrganisasiByNama } from "../organisasi/organisasi.repo.js";
import {
  createOrganisatorUser as createOrganisatorUserRecord,
  deleteOrganisatorUser as deleteOrganisatorUserRecord,
  listOrganisatorUsers as listOrganisatorUserRecords,
  updateOrganisatorUser as updateOrganisatorUserRecord,
  findOrganisatorUserByEmail,
  findOrganisatorUserById,
  findOrganisatorUserByNim,
} from "./organisatoruser.repo.js";
import { enqueueMail } from "../../mail/mailer.queue.js";
import { MailConfirmationStatus, MailType } from "../../mail/mailer.types.js";
import sequelize from "../../models/index.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const createOrganisatorUserSchema = z.object({
  nim: trimmedRequiredString("NIM is required."),
  email: z.preprocess(
    (value) =>
      typeof value === "string" ? value.trim().toLowerCase() : (value ?? ""),
    z.email("Email must be a valid email address."),
  ),
  name: trimmedRequiredString("Name is required."),
  namaOrganisasi: trimmedRequiredString("Nama organisasi is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const listOrganisatorUsers = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const organisatorUsers = await listOrganisatorUserRecords();
  res.status(200).json(organisatorUsers);
};

const getOrganisatorUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const organisatorUser = await findOrganisatorUserById(req.params.id);

    if (!organisatorUser) {
      throw new Error("Organisator user not found.");
    }

    res.status(200).json(organisatorUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(404).json({ message });
  }
};

const postOrganisatorUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = createOrganisatorUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;
    const existingOrganisatorUserByNim = await findOrganisatorUserByNim(
      input.nim,
    );

    if (existingOrganisatorUserByNim) {
      throw new Error("NIM is already registered.");
    }

    const existingOrganisatorUserByEmail = await findOrganisatorUserByEmail(
      input.email,
    );

    if (existingOrganisatorUserByEmail) {
      throw new Error("Email is already registered.");
    }

    const organisasi = await findOrganisasiByNama(input.namaOrganisasi);

    if (!organisasi) {
      throw new Error("Nama organisasi not found.");
    }

    const organisatorUser = await sequelize.transaction(async (t) => {
      const user = await createOrganisatorUserRecord(
        {
          nim: input.nim,
          email: input.email,
          name: input.name,
          organisasiId: organisasi.id,
          password: input.password,
        },
        { transaction: t },
      );

      await enqueueMail(
        {
          type: MailType.ORGANISATOR_REGISTRATION,
          payload: {
            userId: user.id,
          },
        },
        t,
      );

      return user;
    });

    res.status(201).json(organisatorUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const updateOrganisatorUserSchema = createOrganisatorUserSchema
  .partial()
  .extend({
    isVerified: z.boolean().optional(),
    acceptedAt: z.string().nullable().optional(),
  });

const patchOrganisatorUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = updateOrganisatorUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const { namaOrganisasi, ...input } = validationResult.data;

    const existing = await findOrganisatorUserById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: "Organisator user not found." });
      return;
    }

    if (input.nim && input.nim !== existing.nim) {
      const conflict = await findOrganisatorUserByNim(input.nim);
      if (conflict) throw new Error("NIM is already registered.");
    }

    if (input.email && input.email !== existing.email) {
      const conflict = await findOrganisatorUserByEmail(input.email);
      if (conflict) throw new Error("Email is already registered.");
    }

    let organisasiId: number | undefined;
    if (namaOrganisasi && namaOrganisasi !== existing.namaOrganisasi) {
      const organisasi = await findOrganisasiByNama(namaOrganisasi);
      if (!organisasi) throw new Error("Nama organisasi not found.");
      organisasiId = organisasi.id;
    }

    const updated = await updateOrganisatorUserRecord(req.params.id, {
      ...input,
      ...(organisasiId !== undefined ? { organisasiId } : {}),
    });
    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const verifyOrganisatorUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const organisatorUser = await findOrganisatorUserById(req.params.id);
    if (!organisatorUser) {
      throw new Error("Organisator user not found.");
    }

    const updated = await sequelize.transaction(async (t) => {
      const updated = await updateOrganisatorUserRecord(
        req.params.id,
        {
          isVerified: true,
          acceptedAt: new Date().toISOString(),
        },
        {
          transaction: t,
        },
      );

      await enqueueMail(
        {
          type: MailType.ORGANISATOR_ACCEPTANCE,
          payload: {
            userId: updated.id,
            status: MailConfirmationStatus.ACCEPTED,
          },
        },
        t,
      );

      return updated;
    });
    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const deleteOrganisatorUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const existing = await findOrganisatorUserById(req.params.id);

    if (!existing) {
      res.status(404).json({ message: "Organisator user not found." });
      return;
    }

    await deleteOrganisatorUserRecord(req.params.id);
    res.status(200).json({
      message: `Organisator user ${existing.name} successfully deleted.`,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  patchOrganisatorUser,
  postOrganisatorUser,
  deleteOrganisatorUser,
  getOrganisatorUser,
  listOrganisatorUsers,
  verifyOrganisatorUser,
};
