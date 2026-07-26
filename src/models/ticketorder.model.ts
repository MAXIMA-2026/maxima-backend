import {
  AllowNull,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  Default,
  ForeignKey,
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
  NonAttribute,
} from "sequelize";
import ExternalUserModel from "./externaluser.model.js";
import TicketExternal from "./ticketexternal.model.js";

export type TicketOrderStatus =
  | "pending"
  | "awaiting_payment"
  | "paid"
  | "failed"
  | "cancelled"
  | "expired";

@Table({
  tableName: "ticket_orders",
  underscored: false,
  timestamps: true,
})
class TicketOrderModel extends Model<
  InferAttributes<TicketOrderModel>,
  InferCreationAttributes<TicketOrderModel>
> {
  @PrimaryKey
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => ExternalUserModel)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare externalUserId: string;

  @BelongsTo(() => ExternalUserModel)
  declare externalUser: NonAttribute<ExternalUserModel>;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare quantity: number;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare unitPriceIdr: number;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare grossAmountIdr: number;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare referralCode: CreationOptional<string | null>;

  @Unique
  @AllowNull(false)
  @Column(DataType.STRING)
  declare midtransOrderId: string;

  @Default("pending")
  @AllowNull(false)
  @Column(DataType.STRING)
  declare status: CreationOptional<TicketOrderStatus>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare snapToken: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare snapRedirectUrl: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare transactionStatus: CreationOptional<string | null>;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare paymentType: CreationOptional<string | null>;

  @AllowNull(false)
  @Column(DataType.DATE)
  declare expiresAt: Date;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare paidAt: CreationOptional<Date | null>;

  @HasMany(() => TicketExternal)
  declare tickets: NonAttribute<TicketExternal[]>;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default TicketOrderModel;
