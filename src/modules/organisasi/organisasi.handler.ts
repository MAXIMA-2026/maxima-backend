import type { Request, Response } from 'express';
import { z } from 'zod';
import {
  createOrganisasi as createOrganisasiRecord,
  deleteOrganisasi as deleteOrganisasiRecord,
  findOrganisasiById,
  findOrganisasiByNama,
  listOrganisasi as listOrganisasiRecords,
  updateOrganisasi as updateOrganisasiRecord,
} from './organisasi.repo.js';

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === 'string' ? value.trim() : value ?? ''),
    z.string().min(1, message)
  );

const createOrganisasiSchema = z.object({
  namaOrganisasi: trimmedRequiredString('Nama organisasi is required.'),
});

const listOrganisasi = async (
  _req: Request,
  res: Response
): Promise<void> => {
  const organisasiList = await listOrganisasiRecords();
  res.status(200).json(organisasiList);
};

const getOrganisasi = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new Error('Invalid organisasi ID.');
    }

    const organisasi = await findOrganisasiById(id);

    if (!organisasi) {
      throw new Error('Organisasi not found.');
    }

    res.status(200).json(organisasi);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    res.status(404).json({ message });
  }
};

const postOrganisasi = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = createOrganisasiSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? 'Invalid request body.'
      );
    }

    const { namaOrganisasi } = validationResult.data;
    const existingOrganisasi = await findOrganisasiByNama(namaOrganisasi);

    if (existingOrganisasi) {
      throw new Error('Nama organisasi is already registered.');
    }

    const organisasi = await createOrganisasiRecord({ namaOrganisasi });
    res.status(201).json(organisasi);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    res.status(400).json({ message });
  }
};

const updateOrganisasiSchema = createOrganisasiSchema.partial();

const patchOrganisasi = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = updateOrganisasiSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new Error(
        validationResult.error.issues[0]?.message ?? 'Invalid request body.'
      );
    }

    const input = validationResult.data;
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      throw new Error('Invalid organisasi ID.');
    }

    const existing = await findOrganisasiById(id);
    if (!existing) {
      res.status(404).json({ message: 'Organisasi not found.' });
      return;
    }

    if (
      input.namaOrganisasi &&
      input.namaOrganisasi !== existing.namaOrganisasi
    ) {
      const conflict = await findOrganisasiByNama(input.namaOrganisasi);
      if (conflict) throw new Error('Nama organisasi is already registered.');
    }

    const updated = await updateOrganisasiRecord(id, input);
    res.status(200).json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    res.status(400).json({ message });
  }
};

const deleteOrganisasi = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      throw new Error('Invalid organisasi ID.');
    }

    const existing = await findOrganisasiById(id);

    if (!existing) {
      res.status(404).json({ message: 'Organisasi not found.' });
      return;
    }

    await deleteOrganisasiRecord(id);
    res
      .status(200)
      .json({
        message: `Organisasi ${existing.namaOrganisasi} successfully deleted.`,
      });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    res.status(400).json({ message });
  }
};

export {
  deleteOrganisasi,
  getOrganisasi,
  listOrganisasi,
  patchOrganisasi,
  postOrganisasi,
};
