import express from "express";
import {
  listOrganisatorUsers,
  getOrganisatorUser,
  postOrganisatorUser,
  deleteOrganisatorUser,
  patchOrganisatorUser,
  verifyOrganisatorUser,
} from "./organisatoruser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import { turnstileVerification } from "../../middlewares/turnstile.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const organisatorUserRouter = express.Router();

organisatorUserRouter.post("/", turnstileVerification, postOrganisatorUser);
organisatorUserRouter.use(
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
);
organisatorUserRouter.get("/", listOrganisatorUsers);
organisatorUserRouter.get("/:id", getOrganisatorUser);
organisatorUserRouter.patch(
  "/verify/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  verifyOrganisatorUser,
);
organisatorUserRouter.patch(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  patchOrganisatorUser,
);
organisatorUserRouter.delete(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  deleteOrganisatorUser,
);

export default organisatorUserRouter;
