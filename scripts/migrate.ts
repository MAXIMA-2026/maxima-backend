import { Sequelize } from "sequelize";
import { Umzug, SequelizeStorage } from "umzug";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize({
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD?.trim() || null,
  database:
    process.env.NODE_ENV === "test"
      ? process.env.DB_NAME_TEST || process.env.DB_NAME || "boilerplate_db_test"
      : process.env.DB_NAME || "boilerplate_db",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  dialect: "postgres",
  logging: false,
});

const isCompiledRuntime = process.argv[1]?.endsWith("dist/scripts/migrate.js");
const migrationGlob = isCompiledRuntime
  ? "dist/migrations/*.js"
  : "migrations/*.ts";

const umzug = new Umzug({
  migrations: { glob: migrationGlob },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});

const command = process.argv[2];

try {
  if (command === "up") {
    await umzug.up();
  } else if (command === "down") {
    await umzug.down();
  } else if (command === "status") {
    const pending = await umzug.pending();
    const executed = await umzug.executed();
    console.log(
      "Executed:",
      executed.map((m) => m.name),
    );
    console.log(
      "Pending: ",
      pending.map((m) => m.name),
    );
  } else {
    console.error("Usage: tsx scripts/migrate.ts [up|down|status]");
    process.exitCode = 1;
  }
} finally {
  await sequelize.close();
}
