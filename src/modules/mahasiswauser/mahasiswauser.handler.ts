import type { Request, Response } from 'express';
import { randomUUID } from 'node:crypto';
import {
  createMahasiswaUser as createMahasiswaUserRecord,
  findMahasiswaUserByEmail,
  findMahasiswaUserById,
  findMahasiswaUserByNim,
  listMahasiswaUsers as listMahasiswaUserRecords,
} from './mahasiswauser.repo.js';
import type {
  CreateMahasiswaUserInput,
  MahasiswaUser,
} from './mahasiswauser.types.js';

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
    const input = req.body as Partial<CreateMahasiswaUserInput>;
    const nim = input.nim?.trim();
    const email = input.email?.trim().toLowerCase();
    const name = input.name?.trim();
    const angkatan = Number(input.angkatan);
    const prodi = input.prodi?.trim();
    const whatsapp = input.whatsapp?.trim();
    const lineId = input.lineId?.trim();

    if (!nim) {
      throw new Error('NIM is required.');
    }

    if (!name) {
      throw new Error('Name is required.');
    }

    if (!email) {
      throw new Error('Email is required.');
    }

    if (!Number.isInteger(angkatan)) {
      throw new Error('Angkatan must be an integer.');
    }

    if (!prodi) {
      throw new Error('Prodi is required.');
    }

    if (!whatsapp) {
      throw new Error('Whatsapp is required.');
    }

    if (!lineId) {
      throw new Error('Line ID is required.');
    }

    const existingMahasiswaUserByNim = await findMahasiswaUserByNim(nim);

    if (existingMahasiswaUserByNim) {
      throw new Error('NIM is already registered.');
    }

    const existingMahasiswaUserByEmail = await findMahasiswaUserByEmail(email);

    if (existingMahasiswaUserByEmail) {
      throw new Error('Email is already registered.');
    }

    const now = new Date().toISOString();
    const mahasiswaUser: MahasiswaUser = {
      id: randomUUID(),
      nim,
      email,
      name,
      angkatan,
      prodi,
      whatsapp,
      lineId,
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
