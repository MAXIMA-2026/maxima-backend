import {
  AllowNull,
  Column,
  CreatedAt,
  DataType,
  Default,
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
import MailJobEventModel from "./mailjobevent.model.js";

export type MailJobStatus =
  | "pending"
  | "processing"
  | "succeeded"
  | "failed"
  | "dead";

@Table({
  tableName: "mail_jobs",
  underscored: false,
  timestamps: true,
})
class MailJobModel extends Model<
  InferAttributes<MailJobModel>,
  InferCreationAttributes<MailJobModel>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @Default("default")
  @AllowNull(false)
  @Column(DataType.STRING)
  declare queue: CreationOptional<string>;

  @AllowNull(false)
  @Column(DataType.JSONB)
  declare payload: Record<string, unknown>;

  @Default("pending")
  @AllowNull(false)
  @Column(DataType.STRING)
  declare status: CreationOptional<MailJobStatus>;

  @Default(0)
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare attempts: CreationOptional<number>;

  @Default(DataType.NOW)
  @AllowNull(false)
  @Column(DataType.DATE)
  declare runAt: CreationOptional<Date>;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare lockedAt: CreationOptional<Date | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare lockedBy: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare lastError: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare completedAt: CreationOptional<Date | null>;

  @HasMany(() => MailJobEventModel)
  declare events: NonAttribute<MailJobEventModel[]>;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default MailJobModel;
