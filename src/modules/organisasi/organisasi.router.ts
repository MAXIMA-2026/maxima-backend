import express from 'express';
import {
  listOrganisasi,
  getOrganisasi,
  patchOrganisasi,
  postOrganisasi,
  deleteOrganisasi,
} from './organisasi.handler.js';

const organisasiRouter = express.Router();

organisasiRouter.get('/', listOrganisasi);
organisasiRouter.get('/:id', getOrganisasi);
organisasiRouter.post('/', postOrganisasi);
organisasiRouter.patch('/:id', patchOrganisasi);
organisasiRouter.delete('/:id', deleteOrganisasi);

export default organisasiRouter;
