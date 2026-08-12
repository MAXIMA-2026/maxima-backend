import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.createTable("statesregistrations", {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    stateId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "states",
        key: "id",
      },
    },
    mahasiswaUserId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "mahasiswa_users",
        key: "id",
      },
    },
    absenAwal: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    absenAkhir: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Tidak Datang",
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addConstraint("statesregistrations", {
    fields: ["stateId", "mahasiswaUserId"],
    type: "unique",
    name: "unique_state_mahasiswa",
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.dropTable("statesregistrations");
}
