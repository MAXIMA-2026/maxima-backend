import express from "express";
import {
  listOrganisatorUsers,
  getOrganisatorUser,
  postOrganisatorUser,
  deleteOrganisatorUser,
  patchOrganisatorUser,
  verifyOrganisatorUser,
} from "./organisatoruser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";

const organisatorUserRouter = express.Router();

organisatorUserRouter.get("/", authenticate, listOrganisatorUsers);
organisatorUserRouter.get("/:id", authenticate, getOrganisatorUser);
organisatorUserRouter.post("/", postOrganisatorUser);
organisatorUserRouter.patch(
  "/verify/:id",
  authenticate,
  authorize("panitia"),
  verifyOrganisatorUser,
);
organisatorUserRouter.patch("/:id", authenticate, patchOrganisatorUser);
organisatorUserRouter.delete(
  "/:id",
  authenticate,
  authorize("panitia"),
  deleteOrganisatorUser,
);

export default organisatorUserRouter;
