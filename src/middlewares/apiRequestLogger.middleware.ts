import type { NextFunction, Request, Response } from "express";
import { createApiRequestLog } from "../modules/apirequestlog/apirequestlog.repo.js";

const MAX_VALUE_LENGTH = 4_096;
const MAX_ARRAY_ITEMS = 100;
const MAX_OBJECT_KEYS = 100;
const MAX_NESTING_DEPTH = 8;
const MAX_PAYLOAD_BYTES = 16 * 1024;

const sensitiveKeyPattern =
  /authorization|cookie|password|token|secret|credential|signature|api[_-]?key|qr/i;

const truncateString = (value: string): string =>
  value.length > MAX_VALUE_LENGTH
    ? `${value.slice(0, MAX_VALUE_LENGTH)}…[truncated]`
    : value;

const sanitizeValue = (value: unknown, depth = 0): unknown => {
  if (
    value === null ||
    typeof value === "boolean" ||
    typeof value === "number"
  ) {
    return value;
  }

  if (typeof value === "string") return truncateString(value);
  if (typeof value === "undefined") return null;
  if (depth >= MAX_NESTING_DEPTH) return "[truncated: nesting limit]";
  if (Buffer.isBuffer(value)) return "[redacted: binary data]";

  if (Array.isArray(value)) {
    const items = value
      .slice(0, MAX_ARRAY_ITEMS)
      .map((item) => sanitizeValue(item, depth + 1));
    if (value.length > MAX_ARRAY_ITEMS) items.push("[truncated: array limit]");
    return items;
  }

  if (typeof value === "object") {
    const sanitized: Record<string, unknown> = {};
    const entries = Object.entries(value).slice(0, MAX_OBJECT_KEYS);

    for (const [key, item] of entries) {
      sanitized[key] = sensitiveKeyPattern.test(key)
        ? "[redacted]"
        : sanitizeValue(item, depth + 1);
    }

    if (Object.keys(value).length > MAX_OBJECT_KEYS) {
      sanitized._truncated = "object key limit";
    }
    return sanitized;
  }

  return String(value);
};

const sanitizeData = (value: unknown): unknown | null => {
  if (value === undefined) return null;

  try {
    const sanitized = sanitizeValue(value);
    return JSON.stringify(sanitized).length > MAX_PAYLOAD_BYTES
      ? { _truncated: "payload size limit" }
      : sanitized;
  } catch {
    return { _unavailable: "payload could not be serialized" };
  }
};

const getBrowser = (userAgent: string | undefined): string | null => {
  if (!userAgent) return null;

  const matchers: Array<[RegExp, string]> = [
    [/Edg\/([\d.]+)/, "Microsoft Edge"],
    [/OPR\/([\d.]+)/, "Opera"],
    [/Firefox\/([\d.]+)/, "Firefox"],
    [/CriOS\/([\d.]+)/, "Chrome"],
    [/Chrome\/([\d.]+)/, "Chrome"],
    [/Version\/([\d.]+).*Safari\//, "Safari"],
  ];

  for (const [pattern, name] of matchers) {
    const match = userAgent.match(pattern);
    if (match) return `${name} ${match[1]}`;
  }

  return "Unknown";
};

const apiRequestLogger = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const startedAt = Date.now();

  res.on("finish", () => {
    const userAgent = req.get("user-agent");
    const endpoint = req.originalUrl.split("?")[0] || req.path;

    void createApiRequestLog({
      method: req.method,
      endpoint,
      query: sanitizeData(req.query) as Record<string, unknown> | null,
      payload: sanitizeData(req.body),
      clientIp: req.ip,
      userAgent: userAgent ? truncateString(userAgent) : null,
      browser: getBrowser(userAgent),
      authUserId: req.user?.id ?? null,
      authRole: req.user?.role ?? null,
      authEmail: req.user?.email ?? null,
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt,
    }).catch((error: unknown) => {
      console.error("Unable to persist API request log.", error);
    });
  });

  next();
};

export { apiRequestLogger, sanitizeData };
