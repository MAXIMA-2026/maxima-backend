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
import { Col } from "sequelize/lib/utils";

@Table({
    tableName: "refresh_tokens",
    underscored: false,
    timestamps: true,
})
class RefreshTokenModel extends Model<
    InferAttributes<RefreshTokenModel>,
    InferCreationAttributes<RefreshTokenModel>
> {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    declare id: CreationOptional<string>;

    @AllowNull(false)
    @Column(DataType.UUID)
    declare userId: string;

    @AllowNull(false)
    @Column(DataType.STRING)
    declare userType: "panitia" | "mahasiswa" | "organisator";

    @AllowNull(false)
    @Column(DataType.STRING)
    declare tokenHash: string;

    @AllowNull(false)
    @Column(DataType.DATE)
    declare expiresAt: Date;

    @AllowNull(true)
    @Column(DataType.DATE)
    declare revokedAt: Date | null;

    @CreatedAt
    @Column(DataType.DATE)
    declare createdAt: CreationOptional<Date>;

    @UpdatedAt
    @Column(DataType.DATE)
    declare updatedAt: CreationOptional<Date>;
}

export default RefreshTokenModel;