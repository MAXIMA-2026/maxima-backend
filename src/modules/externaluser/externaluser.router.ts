import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import {
  deleteExternalUser,
  getExternalUser,
  listExternalUsers,
  patchExternalUser,
} from "./externaluser.handler.js";
import { DIVISIONS } from "../../constants/division.constants.js";

const externalUserRouter = express.Router();

externalUserRouter.use(
  authenticate,
  authorize("panitia"),
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
);
externalUserRouter.get("/", listExternalUsers);
externalUserRouter.get("/:id", getExternalUser);
externalUserRouter.patch(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  patchExternalUser,
);
externalUserRouter.delete(
  "/:id",
  authorizeDivisi([
    DIVISIONS.Dockmaster,
    DIVISIONS.Navigator,
    DIVISIONS.Helmsman,
    DIVISIONS.Admiral,
  ]),
  deleteExternalUser,
);

export default externalUserRouter;
