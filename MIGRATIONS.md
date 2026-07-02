# Database Migrations Guide

This project uses [Umzug](https://github.com/sequelize/umzug) with Sequelize for database migrations. Migration files live in the `migrations/` directory and are run via `tsx`.

---

## Available Commands

| Command                           | Description                          |
| --------------------------------- | ------------------------------------ |
| `npm run migrate:generate <name>` | Create a new migration file          |
| `npm run migrate:up`              | Run all pending migrations           |
| `npm run migrate:down`            | Roll back the last applied migration |
| `npm run migrate:status`          | Show executed and pending migrations |

---

## 1. Generate a New Migration

```bash
npm run migrate:generate <migration-name>
```

**Example:**

```bash
npm run migrate:generate create-mahasiswa-users
```

This creates a timestamped file in `migrations/`, e.g.:

```
migrations/20260521120000-create-mahasiswa-users.ts
```

The generated file is a blank template:

```ts
import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  // Add your migration logic here
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  // Add your rollback logic here
}
```

---

## 2. Write the Migration

Fill in the `up` function (what to apply) and the `down` function (how to undo it). They must always be inverses of each other.

### Creating a table

```ts
import { DataTypes, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.createTable("mahasiswa_users", {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    nim: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    angkatan: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    prodi: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    whatsapp: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lineId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.dropTable("mahasiswa_users");
}
```

### Adding a column

```ts
export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addColumn("mahasiswa_users", "avatar_url", {
    type: DataTypes.STRING,
    allowNull: true,
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeColumn("mahasiswa_users", "avatar_url");
}
```

### Adding an index

```ts
export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.addIndex("mahasiswa_users", ["email"], {
    unique: true,
    name: "mahasiswa_users_email_unique",
  });
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.removeIndex(
    "mahasiswa_users",
    "mahasiswa_users_email_unique",
  );
}
```

---

## 3. Run Migrations (Up)

Apply all pending migrations in chronological order (oldest timestamp first):

```bash
npm run migrate:up
```

**Example output:**

```
{ event: 'migrating', name: '20260521120000-create-mahasiswa-users' }
{ event: 'migrated',  name: '20260521120000-create-mahasiswa-users', durationSeconds: 0.05 }
```

Umzug tracks which migrations have been run in the `SequelizeMeta` table in your database. Already-applied migrations are skipped automatically.

---

## 4. Check Status

See which migrations have been applied and which are still pending:

```bash
npm run migrate:status
```

**Example output:**

```
Executed: [ '20260506195000-create-mahasiswa-users' ]
Pending:  [ '20260521130000-add-avatar-url' ]
```

---

## 5. Roll Back (Down)

Roll back the **most recently applied** migration:

```bash
npm run migrate:down
```

**Example output:**

```
{ event: 'reverting', name: '20260506195000-create-mahasiswa-users' }
{ event: 'reverted',  name: '20260506195000-create-mahasiswa-users', durationSeconds: 0.03 }
```

> Calling `migrate:down` once rolls back one migration. Call it again to roll back the next one.

---

## 6. Full Example Workflow

```bash
# 1. Generate the migration file
npm run migrate:generate add-avatar-url-to-mahasiswa

# 2. Open the generated file and fill in up() and down()
#    migrations/20260521130000-add-avatar-url-to-mahasiswa.ts

# 3. Check what will run
npm run migrate:status

# 4. Apply the migration
npm run migrate:up

# 5. Verify it ran
npm run migrate:status

# --- If something went wrong ---

# 6. Roll back the last migration
npm run migrate:down

# 7. Fix the migration file, then re-apply
npm run migrate:up
```

---

## Important Notes

- **Never edit an already-applied migration.** If a migration has been run in any environment (staging, production), create a new migration to make further changes instead of modifying the original.
- **`up` and `down` must be inverses.** If `up` creates a table, `down` must drop it. If `up` adds a column, `down` must remove it.
- **Migration order is determined by the timestamp prefix.** The `migrate:generate` script sets this automatically — avoid renaming files manually.
- **`.env` is required.** The migrate script reads `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_HOST`, and `DB_PORT` from your `.env` file.
