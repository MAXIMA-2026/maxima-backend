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
import TicketExternal from "./ticketexternal.model.js";
import TicketInternal from "./ticketinternal.model.js";

@Table({
  tableName: "ticket_qr_tokens",
  underscored: false,
  timestamps: true,
})
class TicketQrToken extends Model<
  InferAttributes<TicketQrToken>,
  InferCreationAttributes<TicketQrToken>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @ForeignKey(() => TicketInternal)
  @AllowNull(true)
  @Column(DataType.UUID)
  declare ticketInternalId: string | null;

  @BelongsTo(() => TicketInternal)
  declare ticketInternal: NonAttribute<TicketInternal | null>;

  @ForeignKey(() => TicketExternal)
  @AllowNull(true)
  @Column(DataType.UUID)
  declare ticketExternalId: string | null;

  @BelongsTo(() => TicketExternal)
  declare ticketExternal: NonAttribute<TicketExternal | null>;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare tokenHash: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  declare encryptedToken: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare encryptionIv: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare encryptionAuthTag: string;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare revokedAt: CreationOptional<Date | null>;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default TicketQrToken;
