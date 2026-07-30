import type { Request, Response } from "express";
import { z } from "zod";
import { DIVISIONS } from "../../constants/division.constants.js";
import type { CreatePanitiaUserInput } from "./panitiauser.types.js";
import {
  listPanitiaUsers as listPanitiaUserRecords,
  findPanitiaUserById as findPanitiaUserRecordById,
  findPanitiaUserByNIM as findPanitiaUserRecordByNIM,
  findPanitiaUserByEmail as findPanitiaUserRecordByEmail,
  createPanitiaUser as createPanitiaUserRecord,
  updatePanitiaUser as updatePanitiaUserRecord,
  deletePanitiaUser as deletePanitiaUserRecord,
} from "./panitiauser.repo.js";
import { enqueueMail } from "../../mail/mailer.queue.js";
import { MailConfirmationStatus, MailType } from "../../mail/mailer.types.js";
import sequelize from "../../models/index.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const createPanitiaUserSchema = z.object({
  nim: trimmedRequiredString("NIM is required."),
  name: trimmedRequiredString("Name is required."),
  email: z.preprocess(
    (value) =>
      typeof value === "string" ? value.trim().toLowerCase() : (value ?? ""),
    z.email("Email must be a valid email address."),
  ),
  password: z.string().min(8, "Password must be at least 8 characters."),
  divisi: z.enum(DIVISIONS, "Divisi is invalid."),
});

const updatePanitiaUserSchema = createPanitiaUserSchema.partial();

const listPanitiaUser = async (_req: Request, res: Response): Promise<void> => {
  const panitiaUsers = await listPanitiaUserRecords();
  res.status(200).json(panitiaUsers);
};

const getPanitiaUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const panitiaUser = await findPanitiaUserRecordById(req.params.id);
    if (!panitiaUser) {
      throw new Error("Panitia user not found.");
    }

    res.status(200).json(panitiaUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(404).json({ message });
  }
};

const postPanitiaUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const validationResult = createPanitiaUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;
    const existingMahasiswaUserByNim = await findPanitiaUserRecordByNIM(
      input.nim,
    );
    if (existingMahasiswaUserByNim) {
      throw new Error("NIM is already registered.");
    }

    const existingMahasiswaUserByEmail = await findPanitiaUserRecordByEmail(
      input.email,
    );
    if (existingMahasiswaUserByEmail) {
      throw new Error("Email is already registered.");
    }

    const newPanitiaUser = await sequelize.transaction(async (t) => {
      const user = await createPanitiaUserRecord(
        input as CreatePanitiaUserInput,
        { transaction: t },
      );

      await enqueueMail(
        {
          type: MailType.PANITIA_REGISTRATION,
          payload: {
            userId: user.id,
          },
        },
        t,
      );

      return user;
    });

    res.status(201).json(newPanitiaUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const patchPanitiaUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const validationResult = updatePanitiaUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;
    const existing = await findPanitiaUserRecordById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: "Panitia user not found." });
      return;
    }

    if (input.nim && input.nim !== existing.nim) {
      const conflict = await findPanitiaUserRecordByNIM(input.nim);
      if (conflict) throw new Error("NIM is already registered.");
    }

    if (input.email && input.email !== existing.email) {
      const conflict = await findPanitiaUserRecordByEmail(input.email);
      if (conflict) throw new Error("Email is already registered.");
    }

    const updated = await updatePanitiaUserRecord(req.params.id, input);
    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const verifyPanitiaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const panitiaUser = await findPanitiaUserRecordById(req.params.id);
    if (!panitiaUser) {
      throw new Error("Panitia user not found.");
    }

    const updated = await sequelize.transaction(async (t) => {
      const updated = await updatePanitiaUserRecord(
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
          type: MailType.PANITIA_ACCEPTANCE,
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

const deletePanitiaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const existing = await findPanitiaUserRecordById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: "Mahasiswa user not found." });
      return;
    }

    await deletePanitiaUserRecord(req.params.id);
    res.status(200).json({
      message: `Panitia user ${existing.name} successfully deleted.`,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  listPanitiaUser,
  getPanitiaUser,
  postPanitiaUser,
  patchPanitiaUser,
  verifyPanitiaUser,
  deletePanitiaUser,
};
