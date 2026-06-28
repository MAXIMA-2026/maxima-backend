import dotenv from 'dotenv';

dotenv.config();
process.env.DB_NAME =
  process.env.DB_NAME_TEST ?? `${process.env.DB_NAME ?? 'boilerplate_db'}_test`;
