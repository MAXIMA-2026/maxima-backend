import express from 'express';
import {
  getMahasiswaUser,
  listMahasiswaUsers,
  postMahasiswaUser,
} from './mahasiswauser.handler.js';

const mahasiswaUserRouter = express.Router();

mahasiswaUserRouter.get('/', listMahasiswaUsers);
mahasiswaUserRouter.get('/:id', getMahasiswaUser);
mahasiswaUserRouter.post('/', postMahasiswaUser);

export default mahasiswaUserRouter;
