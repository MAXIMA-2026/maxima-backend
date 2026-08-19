import {
  AllowNull,
  AutoIncrement,
  Column,
  CreatedAt,
  DataType,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  Unique,
  UpdatedAt,
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from "sequelize";
import OrganisatorUserModel from "./organisatoruser.model.js";
import StateModel from "./state.model.js";

@Table({
  tableName: "organisasi",
  underscored: false,
  timestamps: true,
})
class OrganisasiModel extends Model<
  InferAttributes<OrganisasiModel>,
  InferCreationAttributes<OrganisasiModel>
> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: CreationOptional<number>;

  @Unique
  @AllowNull(false)
  @Column(DataType.STRING)
  declare namaOrganisasi: string;

  @HasMany(() => OrganisatorUserModel)
  declare organisatorUsers: OrganisatorUserModel[];

  @HasMany(() => StateModel)
  declare states: StateModel[];

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default OrganisasiModel;
