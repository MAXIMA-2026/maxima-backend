import type { QueryInterface } from "sequelize";

const INDEX_NAME = "ticket_internal_mahasiswa_user_id_unique";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addIndex("ticket_internal", ["mahasiswaUserId"], {
    name: INDEX_NAME,
    unique: true,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeIndex("ticket_internal", INDEX_NAME);
}
