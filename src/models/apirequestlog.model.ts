import {
  AllowNull,
  Column,
  CreatedAt,
  DataType,
  Default,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from "sequelize";
import type { Role } from "../modules/auth/auth.types.js";

@Table({
  tableName: "api_request_logs",
  underscored: false,
  timestamps: true,
  updatedAt: false,
})
class ApiRequestLogModel extends Model<
  InferAttributes<ApiRequestLogModel>,
  InferCreationAttributes<ApiRequestLogModel>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @AllowNull(false)
  @Column(DataType.STRING(10))
  declare method: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare endpoint: string;

  @AllowNull(true)
  @Column(DataType.JSONB)
  declare query: CreationOptional<Record<string, unknown> | null>;

  @AllowNull(true)
  @Column(DataType.JSONB)
  declare payload: CreationOptional<unknown | null>;

  @AllowNull(false)
  @Column(DataType.STRING(64))
  declare clientIp: string;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare userAgent: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare browser: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.UUID)
  declare authUserId: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare authRole: CreationOptional<Role | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare authEmail: CreationOptional<string | null>;

  @AllowNull(false)
  @Column(DataType.SMALLINT)
  declare statusCode: number;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare durationMs: number;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;
}

export default ApiRequestLogModel;
