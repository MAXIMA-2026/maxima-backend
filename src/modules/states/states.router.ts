import express from "express";
import {
  listStates,
  getState,
  patchState,
  postState,
  deleteState,
} from "./states.handler.js";

const statesRouter = express.Router();

statesRouter.get("/", listStates);
statesRouter.get("/:id", getState);
statesRouter.post("/", postState);
statesRouter.patch("/:id", patchState);
statesRouter.delete("/:id", deleteState);

export default statesRouter;
