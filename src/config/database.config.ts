import dotenv from "dotenv";

dotenv.config();

const buildConfig = () => {
  const password = process.env.DB_PASSWORD?.trim();

  return {
    username: process.env.DB_USER || "postgres",
    password: password || null,
    database: process.env.DB_NAME || "boilerplate_db",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    dialect: "postgres",
    logging: process.env.NODE_ENV === "development" ? console.log : false,
  };
};

export default {
  development: buildConfig(),
  test: buildConfig(),
  production: buildConfig(),
};
