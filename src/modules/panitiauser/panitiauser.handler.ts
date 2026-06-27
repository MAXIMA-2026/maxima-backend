import type { Request, Response } from "express";
import type { PanitiaUser } from "./panitiauser.types.js";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { 
    listPanitiaUsers as listPanitiaUserRecords,
    findPanitiaUserById as findPanitiaUserRecordById,
    findPanitiaUserByNIM as findPanitiaUserRecordByNIM,
    findPanitiaUserByEmail as findPanitiaUserRecordByEmail,
    createPanitiaUser as createPanitiaUserRecord,
    updatePanitiaUser as updatePanitiaUserRecord,
    deletePanitiaUser as deletePanitiaUserRecord
} from "./panitiauser.repo.js";

const trimmedRequiredString = (message: string) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : (value ?? "")),
    z.string().min(1, message),
  );

const listPanitiaUser = async (_req: Request, res: Response): Promise<void> => {
  const panitiaUsers = await listPanitiaUserRecords();
  return res.status(200).json(panitiaUsers);
};

const getPanitiaUser = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json(req.user);
};

const postPanitiaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {

};

const deletePanitiaUser = async (
  req: Request,
  res: Response,
): Promise<void> => {};

export { listPanitiaUser, getPanitiaUser, postPanitiaUser, deletePanitiaUser };
