import { DataTypes, type QueryInterface } from "sequelize";
import { mahasiswaBaru2026Data } from "../src/data/mahasiswabaru2026.data.js";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      "mahasiswa_baru",
      {
        nim: {
          type: DataTypes.STRING,
          allowNull: false,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        prodi: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        angkatan: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
        },
      },
      { transaction },
    );

    const timestamp = new Date();
    await queryInterface.bulkInsert(
      "mahasiswa_baru",
      mahasiswaBaru2026Data.map((mahasiswa) => ({
        ...mahasiswa,
        createdAt: timestamp,
        updatedAt: timestamp,
      })),
      { transaction },
    );
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.dropTable("mahasiswa_baru");
}
