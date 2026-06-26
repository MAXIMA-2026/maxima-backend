import express from 'express';
import {
    listPanitiaUser,
    getPanitiaUser,
    postPanitiaUser,
    deletePanitiaUser,
} from './panitiauser.handler.js';

const panitiaUserRouter = express.Router();

panitiaUserRouter.get('/', listPanitiaUser);
panitiaUserRouter.get('/:id', getPanitiaUser);
panitiaUserRouter.post('/', postPanitiaUser);
panitiaUserRouter.delete('/:id', deletePanitiaUser);

export default panitiaUserRouter;
