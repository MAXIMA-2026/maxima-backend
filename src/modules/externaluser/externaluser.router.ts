import express from "express";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import {
  deleteExternalUser,
  getExternalUser,
  listExternalUsers,
  patchExternalUser,
} from "./externaluser.handler.js";

const externalUserRouter = express.Router();

externalUserRouter.use(authenticate, authorize("panitia"));
externalUserRouter.get("/", listExternalUsers);
externalUserRouter.get("/:id", getExternalUser);
externalUserRouter.patch("/:id", patchExternalUser);
externalUserRouter.delete("/:id", deleteExternalUser);

export default externalUserRouter;
