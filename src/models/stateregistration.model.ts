import {
  AllowNull,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  Default,
  ForeignKey,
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
import MahasiswaUserModel from "./mahasiswauser.model.js";
import StateModel from "./state.model.js";

@Table({
  tableName: "statesregistrations",
  underscored: false,
  timestamps: true,
})
class StateRegistrationModel extends Model<
  InferAttributes<StateRegistrationModel>,
  InferCreationAttributes<StateRegistrationModel>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @ForeignKey(() => StateModel)
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare stateId: number;

  @BelongsTo(() => StateModel)
  declare state: NonAttribute<StateModel>;

  @ForeignKey(() => MahasiswaUserModel)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare mahasiswaUserId: string;

  @BelongsTo(() => MahasiswaUserModel)
  declare mahasiswaUser: NonAttribute<MahasiswaUserModel>;

  @AllowNull(false)
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare qrToken: CreationOptional<string>;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare absenAwal: Date | null;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare absenAkhir: Date | null;

  @AllowNull(false)
  @Default("Tidak Datang")
  @Column(DataType.STRING)
  declare status: string;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default StateRegistrationModel;
