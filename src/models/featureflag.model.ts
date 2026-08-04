import {
  AllowNull,
  Column,
  CreatedAt,
  DataType,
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

@Table({ tableName: "feature_flags", underscored: false, timestamps: true })
class FeatureFlagModel extends Model<
  InferAttributes<FeatureFlagModel>,
  InferCreationAttributes<FeatureFlagModel>
> {
  @PrimaryKey
  @Column(DataType.STRING)
  declare key: string;

  @AllowNull(false)
  @Column(DataType.BOOLEAN)
  declare enabled: boolean;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: CreationOptional<Date>;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: CreationOptional<Date>;
}

export default FeatureFlagModel;
