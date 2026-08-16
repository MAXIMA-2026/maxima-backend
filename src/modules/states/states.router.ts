import express from "express";
import { DIVISIONS } from "../../constants/division.constants.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisiOrRole,
} from "../../middlewares/authorize.middleware.js";
import {
  listStates,
  getState,
  patchState,
  postState,
  deleteState,
  uploadStateImage,
} from "./states.handler.js";
import { STATE_IMAGE_LIMIT_BYTES } from "./state-images.js";

const statesRouter = express.Router();

const stateReaders = [
  DIVISIONS.Helmsman,
  DIVISIONS.Navigator,
  DIVISIONS.Dockmaster,
  DIVISIONS.Admiral,
];

const stateManagers = [
  DIVISIONS.Helmsman,
  DIVISIONS.Navigator,
  DIVISIONS.Admiral,
];

statesRouter.use(authenticate, authorize("panitia", "organisator"));
statesRouter.post(
  "/images",
  authorizeDivisiOrRole(stateManagers, ["organisator"]),
  express.raw({
    type: "image/webp",
    limit: STATE_IMAGE_LIMIT_BYTES,
  }),
  uploadStateImage,
);
statesRouter.get(
  "/",
  authorizeDivisiOrRole(stateReaders, ["organisator"]),
  listStates,
);
statesRouter.get(
  "/:id",
  authorizeDivisiOrRole(stateReaders, ["organisator"]),
  getState,
);
statesRouter.post(
  "/",
  authorizeDivisiOrRole(stateManagers, ["organisator"]),
  postState,
);
statesRouter.patch(
  "/:id",
  authorizeDivisiOrRole(stateManagers, ["organisator"]),
  patchState,
);
statesRouter.delete(
  "/:id",
  authorizeDivisiOrRole(stateManagers, ["organisator"]),
  deleteState,
);

export default statesRouter;
