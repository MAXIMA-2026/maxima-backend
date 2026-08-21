import {
  AllowNull,
  Column,
  CreatedAt,
  DataType,
  Default,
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
import type { PasswordLoginRole } from "../modules/auth/auth.types.js";

@Table({
  tableName: "password_reset_tokens",
  underscored: false,
  timestamps: true,
})
class PasswordResetTokenModel extends Model<
  InferAttributes<PasswordResetTokenModel>,
  InferCreationAttributes<PasswordResetTokenModel>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;
  @AllowNull(false) @Column(DataType.UUID) declare userId: string;
  @AllowNull(false)
  @Column(DataType.STRING)
  declare userType: PasswordLoginRole;
  @AllowNull(false) @Column(DataType.STRING) declare tokenHash: string;
  @AllowNull(false) @Column(DataType.DATE) declare expiresAt: Date;
  @AllowNull(true) @Column(DataType.DATE) declare usedAt: Date | null;
  @CreatedAt @Column(DataType.DATE) declare createdAt: CreationOptional<Date>;
  @UpdatedAt @Column(DataType.DATE) declare updatedAt: CreationOptional<Date>;
}

export default PasswordResetTokenModel;
