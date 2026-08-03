import bcrypt from "bcryptjs";
import {
  AllowNull,
  BeforeCreate,
  BeforeUpdate,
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
  Unique,
  UpdatedAt,
} from "sequelize-typescript";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute,
} from "sequelize";
import OrganisasiModel from "./organisasi.model.js";

@Table({
  tableName: "organisator_users",
  underscored: false,
  timestamps: true,
})
class OrganisatorUserModel extends Model<
  InferAttributes<OrganisatorUserModel>,
  InferCreationAttributes<OrganisatorUserModel>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: CreationOptional<string>;

  @Unique
  @AllowNull(false)
  @Column(DataType.STRING)
  declare nim: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare name: string;

  @ForeignKey(() => OrganisasiModel)
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare organisasiId: number;

  @BelongsTo(() => OrganisasiModel)
  declare organisasi: NonAttribute<OrganisasiModel>;

  @Unique
  @AllowNull(false)
  @IsEmail
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isVerified: CreationOptional<boolean>;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare acceptedAt: Date | null;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare password: string;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;

  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: OrganisatorUserModel): Promise<void> {
    if (instance.changed("password")) {
      instance.password = await bcrypt.hash(instance.password, 10);
    }
  }
}

export default OrganisatorUserModel;
