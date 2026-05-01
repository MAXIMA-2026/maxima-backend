import { writeFileSync } from 'fs';
import { resolve } from 'path';

const args = process.argv.slice(2);
const migrationName = args[0];

if (!migrationName) {
  console.error('Please provide a migration name');
  console.log('Usage: npm run migrate:generate <migration-name>');
  process.exit(1);
}

const timestamp = new Date()
  .toISOString()
  .replace(/[-:]/g, '')
  .replace('T', '')
  .split('.')[0];

const fileName = `${timestamp}-${migrationName}.ts`;
const filePath = resolve('migrations', fileName);

const template = `import { type QueryInterface, type DataTypes as DataTypesType } from 'sequelize';

export async function up(queryInterface: QueryInterface, DataTypes: typeof DataTypesType): Promise<void> {
  // Add your migration logic here
}

export async function down(queryInterface: QueryInterface, DataTypes: typeof DataTypesType): Promise<void> {
  // Add your rollback logic here
}
`;

writeFileSync(filePath, template);
console.log(`Migration created: ${fileName}`);
