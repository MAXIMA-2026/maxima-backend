import { DataTypes, type QueryInterface } from 'sequelize';

export async function up(
  { context: queryInterface }: { context: QueryInterface }
): Promise<void> {
  await queryInterface.addColumn('mahasiswa_users', 'password', {
    type: DataTypes.STRING,
    allowNull: false,
  });

  await queryInterface.addColumn('organisator_users', 'password', {
    type: DataTypes.STRING,
    allowNull: false,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeColumn('mahasiswa_users', 'password');
  await queryInterface.removeColumn('organisator_users', 'password');
}
