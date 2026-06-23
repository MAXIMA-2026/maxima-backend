import express from "express";
import {
  listOrganisatorUsers,
  getOrganisatorUser,
  postOrganisatorUser,
  deleteOrganisatorUser,
  patchOrganisatorUser,
} from "./organisatoruser.handler.js";

const organisatorUserRouter = express.Router();

organisatorUserRouter.get("/", listOrganisatorUsers);
organisatorUserRouter.get("/:id", getOrganisatorUser);
organisatorUserRouter.post("/", postOrganisatorUser);
organisatorUserRouter.patch("/:id", patchOrganisatorUser);
organisatorUserRouter.delete("/:id", deleteOrganisatorUser);

export default organisatorUserRouter;
