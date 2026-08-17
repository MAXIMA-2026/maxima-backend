import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.changeColumn("states", "quota", {
    type: DataTypes.INTEGER,
    allowNull: true,
  });

  await queryInterface.addColumn("states", "endsAt", {
    type: DataTypes.DATE,
    allowNull: true,
  });

  await queryInterface.sequelize.query(
    `UPDATE "states"
     SET "endsAt" = "scheduledAt" + INTERVAL '3 hours 40 minutes'
     WHERE "endsAt" IS NULL`,
  );

  await queryInterface.changeColumn("states", "endsAt", {
    type: DataTypes.DATE,
    allowNull: false,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeColumn("states", "endsAt");
  await queryInterface.sequelize.query(
    `UPDATE "states" SET "quota" = 1 WHERE "quota" IS NULL`,
  );
  await queryInterface.changeColumn("states", "quota", {
    type: DataTypes.INTEGER,
    allowNull: false,
  });
}
