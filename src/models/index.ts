import dotenv from "dotenv";
import { Sequelize } from "sequelize-typescript";
import ExternalUserModel from "./externaluser.model.js";
import MahasiswaUserModel from "./mahasiswauser.model.js";
import OrganisasiModel from "./organisasi.model.js";
import OrganisatorUserModel from "./organisatoruser.model.js";
import TicketExternal from "./ticketexternal.model.js";
import TicketInternal from "./ticketinternal.model.js";
import TicketQrToken from "./ticketqrtoken.model.js";
import TicketOrderModel from "./ticketorder.model.js";
import PanitiaUserModel from "./panitiauser.model.js";
import RefreshTokenModel from "./refreshtoken.model.js";
import PasswordResetTokenModel from "./passwordresettoken.model.js";
import MailJobModel from "./mailjob.model.js";
import MailJobEventModel from "./mailjobevent.model.js";
import FeatureFlagModel from "./featureflag.model.js";
import MahasiswaBaruModel from "./mahasiswabaru.model.js";
import StateModel from "./state.model.js";
import StateRegistrationModel from "./stateregistration.model.js";
import ApiRequestLogModel from "./apirequestlog.model.js";

dotenv.config();

const sequelize = new Sequelize({
  database: process.env.DB_NAME || "boilerplate_db",
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  dialect: "postgres",
  logging: process.env.NODE_ENV === "development" ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  models: [
    MahasiswaUserModel,
    ExternalUserModel,
    OrganisasiModel,
    OrganisatorUserModel,
    TicketInternal,
    TicketExternal,
    TicketQrToken,
    TicketOrderModel,
    PanitiaUserModel,
    RefreshTokenModel,
    PasswordResetTokenModel,
    MailJobModel,
    MailJobEventModel,
    FeatureFlagModel,
    MahasiswaBaruModel,
    StateModel,
    StateRegistrationModel,
    ApiRequestLogModel,
  ],
});

const checkDatabaseConnection = async (): Promise<boolean> => {
  try {
    await sequelize.authenticate();
    return true;
  } catch {
    return false;
  }
};

const testConnection = async (): Promise<boolean> => {
  const connected = await checkDatabaseConnection();

  if (connected) {
    console.log("Database connection established successfully.");
  } else {
    console.error("Unable to connect to the database.");
  }

  return connected;
};

export {
  ExternalUserModel,
  MahasiswaUserModel,
  OrganisasiModel,
  OrganisatorUserModel,
  TicketExternal,
  TicketInternal,
  TicketQrToken,
  TicketOrderModel,
  PanitiaUserModel,
  RefreshTokenModel,
  PasswordResetTokenModel,
  MailJobModel,
  MailJobEventModel,
  FeatureFlagModel,
  MahasiswaBaruModel,
  StateModel,
  StateRegistrationModel,
  ApiRequestLogModel,
  sequelize,
  checkDatabaseConnection,
  testConnection,
};
export default sequelize;
