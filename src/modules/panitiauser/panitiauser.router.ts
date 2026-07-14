import express from "express";
import {
  listPanitiaUser,
  getPanitiaUser,
  postPanitiaUser,
  patchPanitiaUser,
  verifyPanitiaUser,
  deletePanitiaUser,
} from "./panitiauser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";

const panitiaUserRouter = express.Router();

panitiaUserRouter.get("/", authenticate, listPanitiaUser);
panitiaUserRouter.get("/:id", authenticate, getPanitiaUser);
panitiaUserRouter.post("/", postPanitiaUser);
panitiaUserRouter.patch("/:id", authenticate, patchPanitiaUser);
panitiaUserRouter.patch(
  "/verify/:id",
  authenticate,
  authorize("panitia"),
  verifyPanitiaUser,
);
panitiaUserRouter.delete(
  "/:id",
  authenticate,
  authorize("panitia"),
  deletePanitiaUser,
);

export default panitiaUserRouter;
