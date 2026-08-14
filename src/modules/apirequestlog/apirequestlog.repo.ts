import { Op, type WhereOptions } from "sequelize";
import ApiRequestLogModel from "../../models/apirequestlog.model.js";
import type {
  ApiRequestLogEntry,
  ApiRequestLogList,
} from "./apirequestlog.types.js";

interface CreateApiRequestLogInput {
  method: string;
  endpoint: string;
  query: Record<string, unknown> | null;
  payload: unknown | null;
  clientIp: string;
  userAgent: string | null;
  browser: string | null;
  authUserId: string | null;
  authRole: ApiRequestLogModel["authRole"];
  authEmail: string | null;
  statusCode: number;
  durationMs: number;
}

interface ListApiRequestLogOptions {
  page: number;
  limit: number;
  endpoint?: string;
  authUserId?: string;
  statusCode?: number;
}

const toApiRequestLogEntry = (
  model: ApiRequestLogModel,
): ApiRequestLogEntry => ({
  id: model.id,
  method: model.method,
  endpoint: model.endpoint,
  query: model.query,
  payload: model.payload,
  clientIp: model.clientIp,
  userAgent: model.userAgent,
  browser: model.browser,
  auth:
    model.authUserId && model.authRole && model.authEmail
      ? {
          userId: model.authUserId,
          role: model.authRole,
          email: model.authEmail,
        }
      : null,
  statusCode: model.statusCode,
  durationMs: model.durationMs,
  createdAt: model.createdAt.toISOString(),
});

const createApiRequestLog = async (
  input: CreateApiRequestLogInput,
): Promise<void> => {
  await ApiRequestLogModel.create(input);
};

const listApiRequestLogs = async ({
  page,
  limit,
  endpoint,
  authUserId,
  statusCode,
}: ListApiRequestLogOptions): Promise<ApiRequestLogList> => {
  const where: WhereOptions = {
    ...(endpoint ? { endpoint: { [Op.iLike]: `%${endpoint}%` } } : {}),
    ...(authUserId ? { authUserId } : {}),
    ...(statusCode ? { statusCode } : {}),
  };
  const { count, rows } = await ApiRequestLogModel.findAndCountAll({
    where,
    order: [["createdAt", "DESC"]],
    limit,
    offset: (page - 1) * limit,
  });

  return {
    data: rows.map(toApiRequestLogEntry),
    meta: {
      page,
      limit,
      total: count,
      totalPages: Math.ceil(count / limit),
    },
  };
};

const purgeExpiredApiRequestLogs = async (
  retentionDays: number,
): Promise<number> => {
  const cutoff = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000);
  return ApiRequestLogModel.destroy({
    where: { createdAt: { [Op.lt]: cutoff } },
  });
};

export { createApiRequestLog, listApiRequestLogs, purgeExpiredApiRequestLogs };
