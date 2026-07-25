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

const getQrSecret = (): string =>
  process.env.QR_SECRET ??
  process.env.ACCESS_TOKEN_SECRET ??
  "default_qr_secret_for_development";

const getEncryptionKey = (): Buffer => {
  const source =
    process.env.QR_ENCRYPTION_KEY ??
    process.env.QR_SECRET ??
    "default_qr_encryption_key_for_development";

  return crypto.createHash("sha256").update(source).digest();
};

const buildQrPayload = (rawToken: string): string => {
  const adminFrontendUrl =
    process.env.ADMIN_FRONTEND_URL ?? "http://localhost:5173";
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
  token: string,
): Promise<TicketQrToken | null> => {
  return TicketQrToken.findOne({
    where: {
      tokenHash: hashQrToken(token),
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
  token: string,
): Promise<boolean> => {
  const [revokedCount] = await TicketQrToken.update(
    { revokedAt: new Date() },
    {
      where: {
        tokenHash: hashQrToken(token),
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

  const tokenRecord = await TicketQrToken.create({
    ...ticketIds,
    tokenHash: hashQrToken(rawToken),
    ...encryptQrToken(rawToken),
    revokedAt: null,
  }, options);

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
