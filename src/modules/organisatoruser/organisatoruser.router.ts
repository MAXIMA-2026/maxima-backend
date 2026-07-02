import express from "express";
import {
  listOrganisatorUsers,
  getOrganisatorUser,
  postOrganisatorUser,
  deleteOrganisatorUser,
  patchOrganisatorUser,
} from "./organisatoruser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";

const organisatorUserRouter = express.Router();

organisatorUserRouter.get("/", authenticate, listOrganisatorUsers);
organisatorUserRouter.get("/:id", authenticate, getOrganisatorUser);
organisatorUserRouter.post("/", postOrganisatorUser);
organisatorUserRouter.patch("/:id", authenticate, patchOrganisatorUser);
organisatorUserRouter.delete("/:id", authenticate, deleteOrganisatorUser);

export default organisatorUserRouter;
