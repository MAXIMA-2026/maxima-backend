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
  Unique,
  UpdatedAt,
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute,
} from "sequelize";
import MahasiswaUserModel from "./mahasiswauser.model.js";

@Table({
  tableName: "ticket_internal",
  underscored: false,
  timestamps: true,
})
class TicketInternal extends Model<
  InferAttributes<TicketInternal>,
  InferCreationAttributes<TicketInternal>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @ForeignKey(() => MahasiswaUserModel)
  @Unique("ticket_internal_mahasiswa_user_id_unique")
  @AllowNull(false)
  @Column(DataType.UUID)
  declare mahasiswaUserId: string;

  @BelongsTo(() => MahasiswaUserModel)
  declare mahasiswaUser: NonAttribute<MahasiswaUserModel>;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare checkedInAt: CreationOptional<Date | null>;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default TicketInternal;
