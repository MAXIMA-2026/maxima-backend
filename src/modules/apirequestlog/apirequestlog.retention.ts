import { purgeExpiredApiRequestLogs } from "./apirequestlog.repo.js";

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
const API_REQUEST_LOG_RETENTION_DAYS = 30;

const purgeApiRequestLogs = async (): Promise<void> => {
  const deleted = await purgeExpiredApiRequestLogs(
    API_REQUEST_LOG_RETENTION_DAYS,
  );
  if (deleted > 0) {
    console.log(`Deleted ${deleted} expired API request logs.`);
  }
};

const startApiRequestLogRetentionJob = (): void => {
  void purgeApiRequestLogs().catch((error: unknown) => {
    console.error("Unable to purge expired API request logs.", error);
  });

  const timer = setInterval(() => {
    void purgeApiRequestLogs().catch((error: unknown) => {
      console.error("Unable to purge expired API request logs.", error);
    });
  }, DAY_IN_MILLISECONDS);
  timer.unref();
};

export { startApiRequestLogRetentionJob };
