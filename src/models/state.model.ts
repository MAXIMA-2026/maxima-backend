import {
  AllowNull,
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute,
} from "sequelize";
import OrganisasiModel from "./organisasi.model.js";
import StateRegistrationModel from "./stateregistration.model.js";

@Table({
  tableName: "states",
  underscored: false,
  timestamps: true,
})
class StateModel extends Model<
  InferAttributes<StateModel>,
  InferCreationAttributes<StateModel>
> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: CreationOptional<number>;

  @ForeignKey(() => OrganisasiModel)
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare organisationId: number;

  @BelongsTo(() => OrganisasiModel)
  declare organisasi: NonAttribute<OrganisasiModel>;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare stateName: string;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare logoUrl: string | null;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare imageUrl: string | null;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare description: string | null;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare groupLink: string | null;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare dresscode: string | null;

  @AllowNull(true)
  @Column(DataType.INTEGER)
  declare quota: number | null;

  @AllowNull(false)
  @Column(DataType.DATE)
  declare scheduledAt: Date;

  @AllowNull(false)
  @Column(DataType.DATE)
  declare endsAt: Date;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare location: string;

  @HasMany(() => StateRegistrationModel)
  declare statesRegistrations: StateRegistrationModel[];

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default StateModel;
