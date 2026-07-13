import { DataTypes, type QueryInterface } from 'sequelize';

export async function up({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
    await queryInterface.addColumn('panitia_users', 'referralCode', {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true
    })
}

export async function down({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
    await queryInterface.removeColumn('panitia_users', 'referralCode');
}
