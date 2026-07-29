import { type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addIndex("mail_jobs", ["queue", "status", "runAt"], {
    name: "idx_mail_jobs_dequeue",
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeIndex("mail_jobs", "idx_mail_jobs_dequeue");
}
