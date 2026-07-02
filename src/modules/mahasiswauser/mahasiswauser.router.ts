import express from "express";
import {
  deleteMahasiswaUser,
  getMahasiswaUser,
  listMahasiswaUsers,
  patchMahasiswaUser,
  postMahasiswaUser,
} from "./mahasiswauser.handler.js";
import authenticate from "../../middlewares/authenticate.middleware.js";

const mahasiswaUserRouter = express.Router();

mahasiswaUserRouter.get("/", authenticate, listMahasiswaUsers);
mahasiswaUserRouter.get("/:id", authenticate, getMahasiswaUser);
mahasiswaUserRouter.post("/", postMahasiswaUser);
mahasiswaUserRouter.patch("/:id", authenticate, patchMahasiswaUser);
mahasiswaUserRouter.delete("/:id", authenticate, deleteMahasiswaUser);

export default mahasiswaUserRouter;
