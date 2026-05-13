import type { Request, Response } from 'express';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import {
  createMahasiswaUser as createMahasiswaUserRecord,
  findMahasiswaUserByEmail,
  findMahasiswaUserById,
  findMahasiswaUserByNim,
  listMahasiswaUsers as listMahasiswaUserRecords,
} from './mahasiswauser.repo.js';
import type { MahasiswaUser } from './mahasiswauser.types.js';

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === 'string' ? value.trim() : value ?? ''),
    z.string().min(1, message)
  );

const createMahasiswaUserSchema = z.object({
  nim: trimmedRequiredString('NIM is required.'),
  email: z.preprocess(
    (value) =>
      typeof value === 'string' ? value.trim().toLowerCase() : value ?? '',
    z
      .string()
      .min(1, 'Email is required.')
      .email('Email must be a valid email address.')
  ),
  name: trimmedRequiredString('Name is required.'),
  angkatan: z.preprocess(
    (value) => (typeof value === 'string' ? value.trim() : value),
    z.coerce.number().int('Angkatan must be an integer.')
  ),
  prodi: trimmedRequiredString('Prodi is required.'),
  whatsapp: trimmedRequiredString('Whatsapp is required.'),
  lineId: trimmedRequiredString('Line ID is required.'),
});

const listMahasiswaUsers = async (
  _req: Request,
  res: Response
): Promise<void> => {
  const mahasiswaUsers = await listMahasiswaUserRecords();
  res.status(200).json(mahasiswaUsers);
};

const getMahasiswaUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const mahasiswaUser = await findMahasiswaUserById(req.params.id);

    if (!mahasiswaUser) {
      throw new Error('Mahasiswa user not found.');
    }

    res.status(200).json(mahasiswaUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    res.status(404).json({ message });
  }
};

const postMahasiswaUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = createMahasiswaUserSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? 'Invalid request body.'
      );
    }

    const input = validationResult.data;
    const existingMahasiswaUserByNim = await findMahasiswaUserByNim(input.nim);

    if (existingMahasiswaUserByNim) {
      throw new Error('NIM is already registered.');
    }

    const existingMahasiswaUserByEmail = await findMahasiswaUserByEmail(
      input.email
    );

    if (existingMahasiswaUserByEmail) {
      throw new Error('Email is already registered.');
    }

    const now = new Date().toISOString();
    const mahasiswaUser: MahasiswaUser = {
      id: randomUUID(),
      nim: input.nim,
      email: input.email,
      name: input.name,
      angkatan: input.angkatan,
      prodi: input.prodi,
      whatsapp: input.whatsapp,
      lineId: input.lineId,
      createdAt: now,
      updatedAt: now,
    };

    await createMahasiswaUserRecord(mahasiswaUser);
    res.status(201).json(mahasiswaUser);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    res.status(400).json({ message });
  }
};

export { getMahasiswaUser, listMahasiswaUsers, postMahasiswaUser };
