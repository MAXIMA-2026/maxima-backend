import express from "express";
import {
  deleteMahasiswaUser,
  getMahasiswaUser,
  listMahasiswaUsers,
  patchMahasiswaUser,
  postMahasiswaUser,
} from "./mahasiswauser.handler.js";

const mahasiswaUserRouter = express.Router();

mahasiswaUserRouter.get("/", listMahasiswaUsers);
mahasiswaUserRouter.get("/:id", getMahasiswaUser);
mahasiswaUserRouter.post("/", postMahasiswaUser);
mahasiswaUserRouter.patch("/:id", patchMahasiswaUser);
mahasiswaUserRouter.delete("/:id", deleteMahasiswaUser);

export default mahasiswaUserRouter;
