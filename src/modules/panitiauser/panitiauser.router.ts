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
import { authorizeDivisi } from "../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const panitiaUserRouter = express.Router();

panitiaUserRouter.post("/", turnstileVerification, postPanitiaUser);
panitiaUserRouter.use(authenticate);
panitiaUserRouter.get("/", listPanitiaUser);
panitiaUserRouter.get("/:id", getPanitiaUser);
panitiaUserRouter.patch("/:id", patchPanitiaUser);
panitiaUserRouter.patch(
  "/verify/:id",
  authorizeDivisi([DIVISIONS.Dockmaster, DIVISIONS.Navigator]),
  verifyPanitiaUser,
);
panitiaUserRouter.delete(
  "/:id",
  authorizeDivisi([DIVISIONS.Dockmaster, DIVISIONS.Navigator]),
  deletePanitiaUser,
);

export default panitiaUserRouter;
