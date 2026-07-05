import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const table = await queryInterface.describeTable("ticket_orders");
  if (table.attendees) {
    await queryInterface.removeColumn("ticket_orders", "attendees");
  }
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const table = await queryInterface.describeTable("ticket_orders");
  if (!table.attendees) {
    await queryInterface.addColumn("ticket_orders", "attendees", {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    });
  }
}
