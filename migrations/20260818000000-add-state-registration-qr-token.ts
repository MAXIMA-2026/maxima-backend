import { randomBytes } from "node:crypto";
import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addColumn("statesregistrations", "qrToken", {
    type: DataTypes.STRING,
    allowNull: true,
  });

  const [rows] = (await queryInterface.sequelize.query(
    'SELECT "id" FROM "statesregistrations" WHERE "qrToken" IS NULL',
  )) as unknown as [{ id: string }[]];
  for (const row of rows ?? []) {
    await queryInterface.bulkUpdate(
      "statesregistrations",
      { qrToken: randomBytes(32).toString("base64url") },
      { id: row.id },
    );
  }

  await queryInterface.changeColumn("statesregistrations", "qrToken", {
    type: DataTypes.STRING,
    allowNull: false,
  });
  await queryInterface.addIndex("statesregistrations", ["qrToken"], {
    name: "statesregistrations_qr_token_unique",
    unique: true,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeIndex(
    "statesregistrations",
    "statesregistrations_qr_token_unique",
  );
  await queryInterface.removeColumn("statesregistrations", "qrToken");
}
