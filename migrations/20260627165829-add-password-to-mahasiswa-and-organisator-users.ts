import bcrypt from "bcryptjs";
import { DataTypes, type QueryInterface } from "sequelize";

// Seeded mahasiswa/organisator rows predate the password column, so it can't
// be added as NOT NULL directly. Add it nullable, backfill a placeholder
// hash, then tighten the constraint.
const PLACEHOLDER_PASSWORD = "Password123!";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const mahasiswaColumns =
    await queryInterface.describeTable("mahasiswa_users");
  const organisatorColumns =
    await queryInterface.describeTable("organisator_users");

  if (!mahasiswaColumns.password) {
    await queryInterface.addColumn("mahasiswa_users", "password", {
      type: DataTypes.STRING,
      allowNull: true,
    });
  }

  if (!organisatorColumns.password) {
    await queryInterface.addColumn("organisator_users", "password", {
      type: DataTypes.STRING,
      allowNull: true,
    });
  }

  const placeholderHash = await bcrypt.hash(PLACEHOLDER_PASSWORD, 10);

  await queryInterface.bulkUpdate(
    "mahasiswa_users",
    { password: placeholderHash },
    { password: null },
  );

  await queryInterface.bulkUpdate(
    "organisator_users",
    { password: placeholderHash },
    { password: null },
  );

  await queryInterface.changeColumn("mahasiswa_users", "password", {
    type: DataTypes.STRING,
    allowNull: false,
  });

  await queryInterface.changeColumn("organisator_users", "password", {
    type: DataTypes.STRING,
    allowNull: false,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeColumn("mahasiswa_users", "password");
  await queryInterface.removeColumn("organisator_users", "password");
}
