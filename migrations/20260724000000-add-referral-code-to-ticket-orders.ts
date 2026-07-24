import { DataTypes, type QueryInterface } from "sequelize";

const REFERRAL_STATUS_INDEX = "ticket_orders_referral_code_status";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addColumn("ticket_orders", "referralCode", {
    type: DataTypes.STRING,
    allowNull: true,
  });

  await queryInterface.addIndex("ticket_orders", ["referralCode", "status"], {
    name: REFERRAL_STATUS_INDEX,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeIndex("ticket_orders", REFERRAL_STATUS_INDEX);
  await queryInterface.removeColumn("ticket_orders", "referralCode");
}
