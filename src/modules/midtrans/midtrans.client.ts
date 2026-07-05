import midtransClient from "midtrans-client";

interface MidtransConfig {
  isProduction: boolean;
  serverKey: string;
  clientKey: string;
}

export type MidtransSnapPayload = Record<string, unknown>;
export type MidtransResponse = Record<string, unknown>;

interface MidtransSnapClient {
  createTransaction(payload: MidtransSnapPayload): Promise<MidtransResponse>;
}

interface MidtransCoreClient {
  transaction: {
    status(orderId: string): Promise<MidtransResponse>;
  };
}

let snapClient: MidtransSnapClient | null = null;
let coreClient: MidtransCoreClient | null = null;

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required.`);
  }
  return value;
};

const getMidtransConfig = (): MidtransConfig => ({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === "true",
  serverKey: requireEnv("MIDTRANS_SERVER_KEY"),
  clientKey: requireEnv("MIDTRANS_CLIENT_KEY"),
});

const getMidtransServerKey = (): string => requireEnv("MIDTRANS_SERVER_KEY");

const getSnapClient = (): MidtransSnapClient => {
  if (!snapClient) {
    snapClient = new midtransClient.Snap(getMidtransConfig());
  }
  return snapClient;
};

const getCoreClient = (): MidtransCoreClient => {
  if (!coreClient) {
    coreClient = new midtransClient.CoreApi(getMidtransConfig());
  }
  return coreClient;
};

const pad2 = (value: number): string => String(value).padStart(2, "0");

const formatMidtransTimestamp = (date: Date): string => {
  const wibDate = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const year = wibDate.getUTCFullYear();
  const month = pad2(wibDate.getUTCMonth() + 1);
  const day = pad2(wibDate.getUTCDate());
  const hours = pad2(wibDate.getUTCHours());
  const minutes = pad2(wibDate.getUTCMinutes());
  const seconds = pad2(wibDate.getUTCSeconds());

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds} +0700`;
};

const createSnapTransaction = (
  payload: MidtransSnapPayload,
): Promise<MidtransResponse> => getSnapClient().createTransaction(payload);

const getTransactionStatus = (orderId: string): Promise<MidtransResponse> =>
  getCoreClient().transaction.status(orderId);

export {
  createSnapTransaction,
  formatMidtransTimestamp,
  getMidtransServerKey,
  getTransactionStatus,
};
