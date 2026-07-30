import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addColumn("ticket_external", "ticketOrderId", {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: "ticket_orders",
      key: "id",
    },
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeColumn("ticket_external", "ticketOrderId");
}
