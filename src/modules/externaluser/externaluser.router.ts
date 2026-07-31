import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import { turnstileVerification } from "../../middlewares/turnstile.middleware.ts"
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

externalUserRouter.use(authenticate, authorize("panitia"));
externalUserRouter.get("/", listExternalUsers);
externalUserRouter.get("/:id", getExternalUser);
externalUserRouter.patch(
  "/:id",
  authorizeDivisi([DIVISIONS.Dockmaster, DIVISIONS.Navigator]),
  patchExternalUser,
);
externalUserRouter.delete(
  "/:id",
  authorizeDivisi([DIVISIONS.Dockmaster, DIVISIONS.Navigator]),
  deleteExternalUser,
);

export default externalUserRouter;
