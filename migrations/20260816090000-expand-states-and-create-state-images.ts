import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.renameColumn("states", "logo", "logoUrl");
  await queryInterface.changeColumn("states", "logoUrl", {
    type: DataTypes.TEXT,
    allowNull: true,
  });
  await queryInterface.addColumn("states", "imageUrl", {
    type: DataTypes.TEXT,
    allowNull: true,
  });
  await queryInterface.changeColumn("states", "description", {
    type: DataTypes.TEXT,
    allowNull: true,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.changeColumn("states", "description", {
    type: DataTypes.STRING,
    allowNull: true,
  });
  await queryInterface.removeColumn("states", "imageUrl");
  await queryInterface.changeColumn("states", "logoUrl", {
    type: DataTypes.STRING,
    allowNull: true,
  });
  await queryInterface.renameColumn("states", "logoUrl", "logo");
}
