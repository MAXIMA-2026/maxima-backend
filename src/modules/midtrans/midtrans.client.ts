import midtransClient from "midtrans-client";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";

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
    cancel(orderId: string): Promise<MidtransResponse>;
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

const formatMidtransTimestamp = (date: Date): string =>
  format(new TZDate(date, "Asia/Jakarta"), "yyyy-MM-dd HH:mm:ss xx");

const createSnapTransaction = (
  payload: MidtransSnapPayload,
): Promise<MidtransResponse> => getSnapClient().createTransaction(payload);

const getTransactionStatus = (orderId: string): Promise<MidtransResponse> =>
  getCoreClient().transaction.status(orderId);

const cancelTransaction = (orderId: string): Promise<MidtransResponse> =>
  getCoreClient().transaction.cancel(orderId);

export {
  cancelTransaction,
  createSnapTransaction,
  formatMidtransTimestamp,
  getMidtransServerKey,
  getTransactionStatus,
};
