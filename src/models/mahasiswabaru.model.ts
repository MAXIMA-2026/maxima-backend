import {
  AllowNull,
  Column,
  CreatedAt,
  DataType,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from "sequelize";

@Table({
  tableName: "mahasiswa_baru",
  underscored: false,
  timestamps: true,
})
class MahasiswaBaruModel extends Model<
  InferAttributes<MahasiswaBaruModel>,
  InferCreationAttributes<MahasiswaBaruModel>
> {
  @PrimaryKey
  @AllowNull(false)
  @Column(DataType.STRING)
  declare nim: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare name: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare prodi: string;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare angkatan: number;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default MahasiswaBaruModel;
