import bcrypt from "bcryptjs";
import {
  AllowNull,
  BeforeCreate,
  BeforeUpdate,
  Column,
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

@Table({
  tableName: "mahasiswa_users",
  underscored: false,
  timestamps: true,
})
class MahasiswaUserModel extends Model<
  InferAttributes<MahasiswaUserModel>,
  InferCreationAttributes<MahasiswaUserModel>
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
  @Column(DataType.INTEGER)
  declare angkatan: number;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare prodi: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare whatsapp: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare lineId: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare password: string;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  declare stateChangeUsed: CreationOptional<boolean>;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;

  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: MahasiswaUserModel): Promise<void> {
    if (instance.changed("password")) {
      instance.password = await bcrypt.hash(instance.password, 10);
    }
  }
}

export default MahasiswaUserModel;
