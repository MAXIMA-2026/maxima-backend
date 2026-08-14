import app from "./app.js";
import { testConnection } from "./models/index.js";
import { startApiRequestLogRetentionJob } from "./modules/apirequestlog/apirequestlog.retention.js";

const PORT = process.env.PORT || 3000;
const MAX_DATABASE_ATTEMPTS = 5;
const DATABASE_RETRY_DELAY_MS = 2_000;

void testConnection();

const wait = (milliseconds: number) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const startServer = async () => {
  for (let attempt = 1; attempt <= MAX_DATABASE_ATTEMPTS; attempt += 1) {
    if (await testConnection()) {
      startApiRequestLogRetentionJob();
      app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
      });
      return;
    }

    if (attempt < MAX_DATABASE_ATTEMPTS) {
      console.error(
        `Database connection attempt ${attempt}/${MAX_DATABASE_ATTEMPTS} failed; retrying...`,
      );
      await wait(DATABASE_RETRY_DELAY_MS);
    }
  }

  console.error(
    `Database unavailable after ${MAX_DATABASE_ATTEMPTS} attempts; shutting down.`,
  );
  process.exitCode = 1;
};

void startServer();
