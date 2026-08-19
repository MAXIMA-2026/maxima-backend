import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

export const STATE_IMAGE_LIMIT_BYTES = 1024 * 1024;

const supportedImageTypes = {
  "image/webp": (buffer: Buffer) =>
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP",
} as const;

type SupportedImageType = keyof typeof supportedImageTypes;

const getR2Config = () => {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET_NAME;
  const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL;

  if (
    !accountId ||
    !accessKeyId ||
    !secretAccessKey ||
    !bucket ||
    !publicBaseUrl
  ) {
    throw new Error("R2 image storage is not configured.");
  }

  const publicUrl = new URL(publicBaseUrl);
  if (!["http:", "https:"].includes(publicUrl.protocol)) {
    throw new Error("R2 public URL must use HTTP or HTTPS.");
  }

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    publicBaseUrl: publicUrl.toString(),
  };
};

export const uploadStateImageToR2 = async (
  data: Buffer,
  contentType: string | undefined,
): Promise<string> => {
  const mimeType = contentType?.split(";")[0] as SupportedImageType | undefined;
  const matchesSignature = mimeType ? supportedImageTypes[mimeType] : undefined;

  if (!matchesSignature || !matchesSignature(data)) {
    throw new Error("Image must be an optimized WebP file.");
  }
  if (data.length === 0 || data.length > STATE_IMAGE_LIMIT_BYTES) {
    throw new Error("Image must not exceed 1 MB.");
  }

  const config = getR2Config();
  const key = `states/${new Date().getUTCFullYear()}/${randomUUID()}.webp`;
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });

  await client.send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: data,
      ContentType: mimeType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return `${config.publicBaseUrl.replace(/\/$/, "")}/${key}`;
};
