import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addColumn("states", "groupLink", {
    type: DataTypes.TEXT,
    allowNull: true,
  });
  await queryInterface.addColumn("states", "dresscode", {
    type: DataTypes.TEXT,
    allowNull: true,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeColumn("states", "dresscode");
  await queryInterface.removeColumn("states", "groupLink");
}
