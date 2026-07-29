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
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute,
} from "sequelize";
import MailJobModel from "./mailjob.model.js";

export type MailJobEventType =
  | "enqueued"
  | "started"
  | "succeeded"
  | "failed"
  | "dead";

@Table({
  tableName: "mail_job_events",
  underscored: false,
  timestamps: true,
  updatedAt: false, // append-only log, no need to track updates
})
class MailJobEventModel extends Model<
  InferAttributes<MailJobEventModel>,
  InferCreationAttributes<MailJobEventModel>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @ForeignKey(() => MailJobModel)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare mailJobId: string;

  @BelongsTo(() => MailJobModel)
  declare mailJob: NonAttribute<MailJobModel>;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare eventType: MailJobEventType;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare message: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.JSONB)
  declare errorDetail: CreationOptional<Record<string, unknown> | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare workerId: CreationOptional<string | null>;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;
}

export default MailJobEventModel;
