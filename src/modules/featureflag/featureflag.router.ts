import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import { authorizeDivisi } from "../../middlewares/authorize.middleware.js";
import { DIVISIONS } from "../../constants/division.constants.js";
import {
  getFeatureFlagManagement,
  getFeatureFlags,
  patchFeatureFlag,
} from "./featureflag.handler.js";

const featureFlagRouter = express.Router();

featureFlagRouter.get("/", getFeatureFlags);
featureFlagRouter.get(
  "/manage",
  authenticate,
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  getFeatureFlagManagement,
);
featureFlagRouter.patch(
  "/:key",
  authenticate,
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  patchFeatureFlag,
);

export default featureFlagRouter;
