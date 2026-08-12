import express from "express";
import { DIVISIONS } from "../../constants/division.constants.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import {
  listStates,
  getState,
  patchState,
  postState,
  deleteState,
} from "./states.handler.js";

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

statesRouter.use(authenticate, authorize("panitia"));
statesRouter.get("/", authorizeDivisi(stateReaders), listStates);
statesRouter.get("/:id", authorizeDivisi(stateReaders), getState);
statesRouter.post("/", authorizeDivisi(stateManagers), postState);
statesRouter.patch("/:id", authorizeDivisi(stateManagers), patchState);
statesRouter.delete("/:id", authorizeDivisi(stateManagers), deleteState);

export default statesRouter;
