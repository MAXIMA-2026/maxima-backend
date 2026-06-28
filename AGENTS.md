# Repository Guidelines

## Project Structure & Module Organization

This is a TypeScript, Express, Sequelize, and Umzug backend. Runtime source lives in `src/`. The entry point is `src/server.ts`, API mounting is in `src/routers/index.ts`, database setup and models live in `src/models/`, and database config is in `src/config/database.config.ts`.

Feature code is organized under `src/modules/<feature>/`:

- `<feature>.router.ts` declares Express routes.
- `<feature>.handler.ts` handles requests, validation, and responses.
- `<feature>.repo.ts` owns persistence access.
- `<feature>.types.ts` stores local TypeScript types.

Schema changes live in `migrations/`; migration utilities live in `scripts/`.

## Build, Test, and Development Commands

Use the Node version from `.nvmrc`, then run `npm install`.

- `npm run dev`: run `src/server.ts` with `tsx`, watch mode, and `.env`.
- `npm run build`: compile TypeScript into `dist/`.
- `npm run start`: run the built server from `dist/src/server.js`.
- `npm run type-check`: run TypeScript checks without emitting files.
- `npm run lint` / `npm run lint:fix`: run ESLint checks or autofixes.
- `npm run format` / `npm run format:check`: apply or verify Prettier formatting.
- `npm run migrate:generate <name>`: create a timestamped migration.
- `npm run migrate:status|up|down`: inspect, apply, or roll back migrations.

## Coding Style & Naming Conventions

Keep modules feature-first and follow suffixes: `.router.ts`, `.handler.ts`, `.repo.ts`, and `.types.ts`. Use explicit TypeScript types for exported functions and Express handlers. Prefer `zod` for request validation. Keep collection routes plural, such as `/mahasiswausers` and `/externalusers`.

Return API errors as JSON with `{ message: string }`, for example `res.status(404).json({ message: "Internal ticket not found." })`. Run Prettier before committing. This codebase uses ES modules and imports local TypeScript files with `.js` extensions for runtime compatibility.

## Testing Guidelines

There is no committed automated test suite yet; `npm test` is a placeholder. For now, run `npm run type-check`, `npm run lint`, and manual API checks before a PR. When adding tests, place them near the module they cover or in `tests/`, and use a `.test.ts` suffix.

## Commit & Pull Request Guidelines

Recent history uses short, direct messages, sometimes with prefixes such as `chore:`. Use concise imperative commits, for example `chore: add ticket migration`.

For PRs, include a summary, validation steps, linked issue when available, and sample requests for API behavior changes. Note migration impact and whether rollback was tested.

## Security & Configuration Tips

Copy `.env.example` to `.env` locally and never commit secrets. Check `MIGRATIONS.md` before editing migration files, and ensure every `up` change has a matching `down` rollback.
