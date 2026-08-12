import express from "express";
import {
  listPanitiaUser,
  getPanitiaUser,
  postPanitiaUser,
  patchPanitiaUser,
  verifyPanitiaUser,
  deletePanitiaUser,
} from "./panitiauser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import { turnstileVerification } from "../../middlewares/turnstile.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const panitiaUserRouter = express.Router();

panitiaUserRouter.post("/", turnstileVerification, postPanitiaUser);
panitiaUserRouter.use(authenticate, authorize("panitia"));
panitiaUserRouter.get("/", listPanitiaUser);
panitiaUserRouter.use(
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
);
panitiaUserRouter.get("/:id", getPanitiaUser);
panitiaUserRouter.patch("/:id", patchPanitiaUser);
panitiaUserRouter.patch(
  "/verify/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  verifyPanitiaUser,
);
panitiaUserRouter.delete(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  deletePanitiaUser,
);

export default panitiaUserRouter;
