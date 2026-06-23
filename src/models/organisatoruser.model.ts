import {
  AllowNull,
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
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@Table({
  tableName: 'organisator_users',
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

  @AllowNull(false)
  @Column(DataType.STRING)
  declare namaOrganisasi: string;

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

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default OrganisatorUserModel;
