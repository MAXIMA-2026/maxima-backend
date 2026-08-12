import express from "express";
import { turnstileVerification } from "../../middlewares/turnstile.middleware.js";
import {
  deleteMahasiswaUser,
  getMahasiswaUser,
  listMahasiswaUsers,
  patchMahasiswaUser,
  postMahasiswaUser,
} from "./mahasiswauser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const mahasiswaUserRouter = express.Router();

mahasiswaUserRouter.post("/", turnstileVerification, postMahasiswaUser);
mahasiswaUserRouter.use(
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
);
mahasiswaUserRouter.get("/", listMahasiswaUsers);
mahasiswaUserRouter.get("/:id", getMahasiswaUser);
mahasiswaUserRouter.patch(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  patchMahasiswaUser,
);
mahasiswaUserRouter.delete(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  deleteMahasiswaUser,
);

export default mahasiswaUserRouter;
