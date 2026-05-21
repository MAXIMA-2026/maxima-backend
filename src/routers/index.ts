import express from 'express';
import mahasiswaUserRouter from '../modules/mahasiswauser/mahasiswauser.router.js';

const router = express.Router();

router.use('/mahasiswausers', mahasiswaUserRouter);

export default router;
