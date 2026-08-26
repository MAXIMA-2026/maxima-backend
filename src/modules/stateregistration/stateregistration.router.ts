import express from "express";
import { DIVISIONS } from "../../constants/division.constants.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize, {
  authorizeDivisi,
} from "../../middlewares/authorize.middleware.js";
import {
  listStateRegistrations,
  getStateRegistration,
  postStateRegistration,
  patchStateRegistration,
  patchStatus,
  deleteStateRegistration,
  listMyStateRegistrations,
  listStateRegistrationsByState,
  postStateRegistrationSelection,
  changeMyStateRegistration,
  scanStateRegistration,
  verifyStateRegistrationScan,
} from "./stateregistration.handler.js";

const stateregistrationRouter = express.Router();

const stateRegistrationManagers = [
  DIVISIONS.Admiral,
  DIVISIONS.Helmsman,
  DIVISIONS.Navigator,
  DIVISIONS.Dockmaster,
];

stateregistrationRouter.get(
  "/me",
  authenticate,
  authorize("mahasiswa"),
  listMyStateRegistrations,
);
stateregistrationRouter.post(
  "/selection",
  authenticate,
  authorize("mahasiswa"),
  postStateRegistrationSelection,
);
stateregistrationRouter.post(
  "/:id/change",
  authenticate,
  authorize("mahasiswa"),
  changeMyStateRegistration,
);
stateregistrationRouter.post(
  "/",
  authenticate,
  authorize("mahasiswa"),
  postStateRegistration,
);

stateregistrationRouter.use(
  authenticate,
  authorize("panitia"),
  authorizeDivisi(stateRegistrationManagers),
);
stateregistrationRouter.post("/scan/verify", verifyStateRegistrationScan);
stateregistrationRouter.post("/scan/confirm", scanStateRegistration);
// Keep the original endpoint available for existing scanner clients.
stateregistrationRouter.post("/scan", scanStateRegistration);
stateregistrationRouter.get("/", listStateRegistrations);
stateregistrationRouter.get("/state/:id", listStateRegistrationsByState);
stateregistrationRouter.get("/:id", getStateRegistration);
stateregistrationRouter.patch("/:id", patchStateRegistration);
stateregistrationRouter.patch("/:id/manual-status", patchStatus);
stateregistrationRouter.delete("/:id", deleteStateRegistration);

export default stateregistrationRouter;
