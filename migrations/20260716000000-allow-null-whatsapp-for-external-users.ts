import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.changeColumn("external_users", "whatsapp", {
    type: DataTypes.STRING,
    allowNull: true,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.sequelize.query(
    `UPDATE "external_users" SET "whatsapp" = '' WHERE "whatsapp" IS NULL`,
  );
  await queryInterface.changeColumn("external_users", "whatsapp", {
    type: DataTypes.STRING,
    allowNull: false,
  });
}
