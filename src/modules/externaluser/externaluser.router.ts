import express from 'express';
import {
  deleteExternalUser,
  getExternalUser,
  listExternalUsers,
  patchExternalUser,
  postExternalUser,
} from './externaluser.handler.js';

const externalUserRouter = express.Router();

externalUserRouter.get('/', listExternalUsers);
externalUserRouter.get('/:id', getExternalUser);
externalUserRouter.post('/', postExternalUser);
externalUserRouter.patch('/:id', patchExternalUser);
externalUserRouter.delete('/:id', deleteExternalUser);

export default externalUserRouter;
