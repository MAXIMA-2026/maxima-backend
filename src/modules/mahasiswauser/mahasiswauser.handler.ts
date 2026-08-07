import type { Request, Response } from "express";
import { z } from "zod";
import {
  createMahasiswaUser as createMahasiswaUserRecord,
  deleteMahasiswaUser as deleteMahasiswaUserRecord,
  findMahasiswaUserByEmail,
  findMahasiswaUserById,
  findMahasiswaUserByNim,
  listMahasiswaUsers as listMahasiswaUserRecords,
  updateMahasiswaUser as updateMahasiswaUserRecord,
} from "./mahasiswauser.repo.js";
import type { CreateMahasiswaUserInput } from "./mahasiswauser.types.js";
import { enqueueMail } from "../../mail/mailer.queue.js";
import { MailType } from "../../mail/mailer.types.js";
import sequelize from "../../models/index.js";
import { isMahasiswaBaruNim } from "../mahasiswabaru/mahasiswabaru.repo.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const createMahasiswaUserSchema = z.object({
  nim: trimmedRequiredString("NIM is required."),
  email: z.preprocess(
    (value) =>
      typeof value === "string" ? value.trim().toLowerCase() : (value ?? ""),
    z.email("Email must be a valid email address."),
  ),
  name: trimmedRequiredString("Name is required."),
  angkatan: z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : value),
    z.coerce.number().int("Angkatan must be an integer."),
  ),
  prodi: trimmedRequiredString("Prodi is required."),
  whatsapp: trimmedRequiredString("Whatsapp is required."),
  lineId: trimmedRequiredString("Line ID is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const listMahasiswaUsers = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const mahasiswaUsers = await listMahasiswaUserRecords();
  res.status(200).json(mahasiswaUsers);
};

const getMahasiswaUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const mahasiswaUser = await findMahasiswaUserById(req.params.id);

    if (!mahasiswaUser) {
      throw new Error("Mahasiswa user not found.");
    }

    res.status(200).json(mahasiswaUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(404).json({ message });
  }
};

const postMahasiswaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = createMahasiswaUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;
    const isRegisteredMahasiswaBaru = await isMahasiswaBaruNim(input.nim);

    if (!isRegisteredMahasiswaBaru) {
      throw new Error("NIM is not registered as a current mahasiswa baru.");
    }

    const existingMahasiswaUserByNim = await findMahasiswaUserByNim(input.nim);

    if (existingMahasiswaUserByNim) {
      throw new Error("NIM is already registered.");
    }

    const existingMahasiswaUserByEmail = await findMahasiswaUserByEmail(
      input.email,
    );

    if (existingMahasiswaUserByEmail) {
      throw new Error("Email is already registered.");
    }

    // Zod's preprocess() infers optional fields even though safeParse already
    // guarantees all of them are present here.
    const mahasiswaUser = await sequelize.transaction(async (t) => {
      const user = await createMahasiswaUserRecord(
        input as CreateMahasiswaUserInput,
        { transaction: t }, // make sure this helper accepts/forwards it
      );

      await enqueueMail(
        {
          type: MailType.INTERNAL_REGISTRATION,
          payload: { userId: user.id },
        },
        t,
      );

      return user;
    });

    res.status(201).json(mahasiswaUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const updateMahasiswaUserSchema = createMahasiswaUserSchema.partial();

const patchMahasiswaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const validationResult = updateMahasiswaUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? "Invalid request body.",
      );
    }

    const input = validationResult.data;

    const existing = await findMahasiswaUserById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: "Mahasiswa user not found." });
      return;
    }

    if (input.nim && input.nim !== existing.nim) {
      const conflict = await findMahasiswaUserByNim(input.nim);
      if (conflict) throw new Error("NIM is already registered.");
    }

    if (input.email && input.email !== existing.email) {
      const conflict = await findMahasiswaUserByEmail(input.email);
      if (conflict) throw new Error("Email is already registered.");
    }

    const updated = await updateMahasiswaUserRecord(req.params.id, input);
    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

const deleteMahasiswaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const existing = await findMahasiswaUserById(req.params.id);

    if (!existing) {
      res.status(404).json({ message: "Mahasiswa user not found." });
      return;
    }

    await deleteMahasiswaUserRecord(req.params.id);
    res.status(200).json({
      message: `Mahasiswa user ${existing.name} successfully deleted.`,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    res.status(400).json({ message });
  }
};

export {
  deleteMahasiswaUser,
  getMahasiswaUser,
  listMahasiswaUsers,
  patchMahasiswaUser,
  postMahasiswaUser,
};
