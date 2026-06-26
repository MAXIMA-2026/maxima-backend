import { DataTypes, type QueryInterface } from 'sequelize';

export async function up({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
    await queryInterface.createTable('panitia_users', {
        id: {
            type: DataTypes.UUID,
            allowNull: false,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4
        },
        nim: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        isVerified: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        },
        divisi: {
            type: DataTypes.STRING,
            allowNull: false
        },
        acceptedAt: {
            type: DataTypes.DATE,
            allowNull: true
        }
    });
}

export async function down({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
    await queryInterface.dropTable('panitia_users');
}
