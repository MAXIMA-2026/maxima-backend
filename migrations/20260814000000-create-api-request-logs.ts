import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.createTable("api_request_logs", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    method: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    endpoint: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    query: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    payload: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    clientIp: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    browser: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    authUserId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    authRole: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    authEmail: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    statusCode: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    durationMs: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addIndex("api_request_logs", ["createdAt"]);
  await queryInterface.addIndex("api_request_logs", ["endpoint", "createdAt"]);
  await queryInterface.addIndex("api_request_logs", [
    "authUserId",
    "createdAt",
  ]);
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.dropTable("api_request_logs");
}
