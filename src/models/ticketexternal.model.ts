import {
  AllowNull,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  Default,
  ForeignKey,
  IsEmail,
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
import ExternalUserModel from "./externaluser.model.js";
import TicketOrderModel from "./ticketorder.model.js";

@Table({
  tableName: "ticket_external",
  underscored: false,
  timestamps: true,
})
class TicketExternal extends Model<
  InferAttributes<TicketExternal>,
  InferCreationAttributes<TicketExternal>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @ForeignKey(() => ExternalUserModel)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare externalUserId: string;

  @BelongsTo(() => ExternalUserModel)
  declare externalUser: NonAttribute<ExternalUserModel>;

  @ForeignKey(() => TicketOrderModel)
  @AllowNull(true)
  @Column(DataType.UUID)
  declare ticketOrderId: CreationOptional<string | null>;

  @BelongsTo(() => TicketOrderModel)
  declare ticketOrder: NonAttribute<TicketOrderModel | null>;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare name: string;

  @AllowNull(false)
  @IsEmail
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare whatsapp: string;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare paidAt: CreationOptional<Date | null>;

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

export default TicketExternal;
