import crypto from "node:crypto";
import { Op, type Transaction } from "sequelize";
import TicketQrToken from "../../../models/ticketqrtoken.model.js";

const TICKET_TYPES = {
  external: "external",
  internal: "internal",
} as const;

type TicketType = (typeof TICKET_TYPES)[keyof typeof TICKET_TYPES];

type EncryptedToken = {
  encryptedToken: string;
  encryptionIv: string;
  encryptionAuthTag: string;
};

type IssuedQrToken = {
  qrPayload: string;
  rawToken: string;
  tokenRecord: TicketQrToken;
};

type QrTokenOptions = {
  transaction?: Transaction;
};

const QR_PREFIX = "MAXIMA2026:v1:";

const getQrSecret = (): string =>
  process.env.QR_SECRET;

const getEncryptionKey = (): Buffer => {
  const source =
    process.env.QR_ENCRYPTION_KEY;

  return crypto.createHash("sha256").update(source).digest();
};

const buildQrPayload = (rawToken: string): string => {
  const adminFrontendUrl =
    process.env.ADMIN_FRONTEND_URL;
  const normalizedBaseUrl = adminFrontendUrl.replace(/\/+$/, "");

  return `${normalizedBaseUrl}/scanner?t=${encodeURIComponent(rawToken)}`;
};

const generateRawQrToken = (): string => {
  return crypto.randomBytes(32).toString("base64url");
};

const hashQrToken = (rawToken: string): string => {
  return crypto
    .createHmac("sha256", getQrSecret())
    .update(rawToken)
    .digest("hex");
};

const encryptQrToken = (rawToken: string): EncryptedToken => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(rawToken, "utf8"),
    cipher.final(),
  ]);

  return {
    encryptedToken: encrypted.toString("base64url"),
    encryptionIv: iv.toString("base64url"),
    encryptionAuthTag: cipher.getAuthTag().toString("base64url"),
  };
};

const decryptQrToken = (tokenRecord: TicketQrToken): string => {
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(tokenRecord.encryptionIv, "base64url"),
  );

  decipher.setAuthTag(Buffer.from(tokenRecord.encryptionAuthTag, "base64url"));

  return Buffer.concat([
    decipher.update(Buffer.from(tokenRecord.encryptedToken, "base64url")),
    decipher.final(),
  ]).toString("utf8");
};

const extractQrToken = (value: string): string => {
  const trimmed = value.trim();

  if (trimmed.startsWith(QR_PREFIX)) {
    return trimmed.slice(QR_PREFIX.length);
  }

  try {
    const url = new URL(trimmed);
    return url.searchParams.get("t") ?? trimmed;
  } catch {
    return trimmed;
  }
};

const findActiveTicketQrToken = async (
  ticketType: TicketType,
  ticketId: string,
  options: QrTokenOptions = {},
): Promise<TicketQrToken | null> => {
  const ticketWhere =
    ticketType === TICKET_TYPES.internal
      ? { ticketInternalId: ticketId }
      : { ticketExternalId: ticketId };

  return TicketQrToken.findOne({
    where: {
      ...ticketWhere,
      revokedAt: {
        [Op.is]: null,
      },
    },
    transaction: options.transaction,
  });
};

const findActiveTicketQrTokenByToken = async (
  scannedToken: string,
): Promise<TicketQrToken | null> => {
  const rawToken = extractQrToken(scannedToken);

  if (!rawToken) return null;

  return TicketQrToken.findOne({
    where: {
      tokenHash: hashQrToken(rawToken),
      revokedAt: {
        [Op.is]: null,
      },
    },
  });
};

const revokeTicketQrToken = async (
  ticketType: TicketType,
  ticketId: string,
): Promise<boolean> => {
  const ticketWhere =
    ticketType === TICKET_TYPES.internal
      ? { ticketInternalId: ticketId }
      : { ticketExternalId: ticketId };

  const [revokedCount] = await TicketQrToken.update(
    { revokedAt: new Date() },
    {
      where: {
        ...ticketWhere,
        revokedAt: {
          [Op.is]: null,
        },
      },
    },
  );

  return revokedCount > 0;
};

const revokeTicketQrTokenByToken = async (
  scannedToken: string,
): Promise<boolean> => {
  const rawToken = extractQrToken(scannedToken);

  if (!rawToken) return false;

  const [revokedCount] = await TicketQrToken.update(
    { revokedAt: new Date() },
    {
      where: {
        tokenHash: hashQrToken(rawToken),
        revokedAt: {
          [Op.is]: null,
        },
      },
    },
  );

  return revokedCount > 0;
};

const issueTicketQrToken = async (
  ticketType: TicketType,
  ticketId: string,
  options: QrTokenOptions = {},
): Promise<IssuedQrToken> => {
  const existing = await findActiveTicketQrToken(ticketType, ticketId, options);

  if (existing) {
    const rawToken = decryptQrToken(existing);
    return {
      qrPayload: buildQrPayload(rawToken),
      rawToken,
      tokenRecord: existing,
    };
  }

  const rawToken = generateRawQrToken();
  const ticketIds =
    ticketType === TICKET_TYPES.internal
      ? { ticketExternalId: null, ticketInternalId: ticketId }
      : { ticketExternalId: ticketId, ticketInternalId: null };

  const tokenRecord = await TicketQrToken.create(
    {
      ...ticketIds,
      tokenHash: hashQrToken(rawToken),
      ...encryptQrToken(rawToken),
      revokedAt: null,
    },
    options,
  );

  return {
    qrPayload: buildQrPayload(rawToken),
    rawToken,
    tokenRecord,
  };
};

const getTicketQrPayload = async (
  ticketType: TicketType,
  ticketId: string,
): Promise<string | null> => {
  const tokenRecord = await findActiveTicketQrToken(ticketType, ticketId);

  if (!tokenRecord) return null;

  return buildQrPayload(decryptQrToken(tokenRecord));
};

export {
  buildQrPayload,
  extractQrToken,
  findActiveTicketQrToken,
  findActiveTicketQrTokenByToken,
  getTicketQrPayload,
  hashQrToken,
  issueTicketQrToken,
  revokeTicketQrToken,
  revokeTicketQrTokenByToken,
  TICKET_TYPES,
};
export type { TicketType };
