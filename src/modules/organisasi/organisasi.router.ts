import express from "express";
import {
  listOrganisasi,
  getOrganisasi,
  patchOrganisasi,
  postOrganisasi,
  deleteOrganisasi,
} from "./organisasi.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const organisasiRouter = express.Router();

organisasiRouter.get("/", listOrganisasi);
organisasiRouter.use(authenticate, authorize("panitia", "organisator"));
organisasiRouter.get("/:id", getOrganisasi);
organisasiRouter.post(
  "/",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  postOrganisasi,
);
organisasiRouter.patch(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  patchOrganisasi,
);
organisasiRouter.delete(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  deleteOrganisasi,
);

export default organisasiRouter;
