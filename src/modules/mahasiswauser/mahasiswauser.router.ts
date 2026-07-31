import express from "express";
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

mahasiswaUserRouter.post("/", postMahasiswaUser);
mahasiswaUserRouter.use(authenticate, authorize("panitia"));
mahasiswaUserRouter.get("/", listMahasiswaUsers);
mahasiswaUserRouter.get("/:id", getMahasiswaUser);
mahasiswaUserRouter.patch(
  "/:id",
  authorizeDivisi([DIVISIONS.Dockmaster, DIVISIONS.Navigator]),
  patchMahasiswaUser,
);
mahasiswaUserRouter.delete(
  "/:id",
  authorizeDivisi([DIVISIONS.Dockmaster, DIVISIONS.Navigator]),
  deleteMahasiswaUser,
);

export default mahasiswaUserRouter;
