import dotenv from 'dotenv';
import { Sequelize } from 'sequelize-typescript';
import MahasiswaUserModel from './mahasiswauser.model.js';

dotenv.config();

const sequelize = new Sequelize({
  database: process.env.DB_NAME || 'boilerplate_db',
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  models: [MahasiswaUserModel],
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

export { MahasiswaUserModel, sequelize, testConnection };
export default sequelize;
