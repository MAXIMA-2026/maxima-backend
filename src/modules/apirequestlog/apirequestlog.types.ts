import type { Role } from "../auth/auth.types.js";

export interface ApiRequestLogEntry {
  id: string;
  method: string;
  endpoint: string;
  query: Record<string, unknown> | null;
  payload: unknown | null;
  clientIp: string;
  userAgent: string | null;
  browser: string | null;
  auth: {
    userId: string;
    role: Role;
    email: string;
  } | null;
  statusCode: number;
  durationMs: number;
  createdAt: string;
}

export interface ApiRequestLogList {
  data: ApiRequestLogEntry[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
