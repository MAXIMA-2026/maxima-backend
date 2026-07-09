import express from "express";
import {
  listStateRegistrations,
  getStateRegistration,
  postStateRegistration,
  patchStateRegistration,
  patchStatus,
  deleteStateRegistration,
} from "./stateregistration.handler.js";

const stateregistrationRouter = express.Router();

stateregistrationRouter.get("/", listStateRegistrations);
stateregistrationRouter.get("/:id", getStateRegistration);
stateregistrationRouter.post("/", postStateRegistration);
stateregistrationRouter.patch("/:id", patchStateRegistration);
stateregistrationRouter.patch("/:id/manual-status", patchStatus);
stateregistrationRouter.delete("/:id", deleteStateRegistration);

export default stateregistrationRouter;
