import express from "express";
import {
  listPanitiaUser,
  getPanitiaUser,
  postPanitiaUser,
  patchPanitiaUser,
  verifyPanitiaUser,
  deletePanitiaUser,
} from "./panitiauser.handler.js";

const panitiaUserRouter = express.Router();

panitiaUserRouter.get("/", listPanitiaUser);
panitiaUserRouter.get("/:id", getPanitiaUser);
panitiaUserRouter.post("/", postPanitiaUser);
panitiaUserRouter.patch("/:id", patchPanitiaUser);
panitiaUserRouter.patch("/verify/:id", verifyPanitiaUser);
panitiaUserRouter.delete("/:id", deletePanitiaUser);

export default panitiaUserRouter;
