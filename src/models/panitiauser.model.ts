import bcrypt from "bcryptjs";
import { randomStringGenerator } from "../utils/generator.utils.js";
import {
  AllowNull,
  Column,
  BeforeCreate,
  BeforeUpdate,
  CreatedAt,
  DataType,
  Default,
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
} from "sequelize";
import type { Division } from "../constants/division.constants.js";

@Table({
  tableName: "panitia_users",
  underscored: false,
  timestamps: true,
})
class PanitiaUserModel extends Model<
  InferAttributes<PanitiaUserModel>,
  InferCreationAttributes<PanitiaUserModel>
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

  @Unique
  @AllowNull(false)
  @IsEmail
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare password: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare divisi: Division;

  @Unique
  @AllowNull(true)
  @Column(DataType.STRING)
  declare referralCode: string;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isVerified: CreationOptional<boolean>;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare acceptedAt: Date | null;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;

  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: PanitiaUserModel): Promise<void> {
    if (instance.changed("password")) {
      instance.password = await bcrypt.hash(instance.password, 10);
    }
  }

  @BeforeCreate
  static async generateReferralCode(instance: PanitiaUserModel): Promise<void> {
    let code: string = "";

    do {
      code = randomStringGenerator(6);
    } while (await PanitiaUserModel.findOne({ where: { referralCode: code } }));

    instance.referralCode = code;
  }
}

export default PanitiaUserModel;
