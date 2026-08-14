import type { Request, Response } from "express";
import { z } from "zod";
import { listApiRequestLogs } from "./apirequestlog.repo.js";

const listQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(25),
  endpoint: z.string().trim().min(1).max(255).optional(),
  authUserId: z.uuid("authUserId must be a valid UUID.").optional(),
  statusCode: z.coerce.number().int().min(100).max(599).optional(),
});

const listApiRequestLog = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({
      message: parsed.error.issues[0]?.message ?? "Invalid query parameters.",
    });
    return;
  }

  res.status(200).json(await listApiRequestLogs(parsed.data));
};

export { listApiRequestLog };
