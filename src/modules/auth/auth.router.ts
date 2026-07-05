import express from "express";
import { externalLogin, login, logout, refresh } from "./auth.handler.js";

const authRouter = express.Router();

authRouter.post("/login", login);
authRouter.post("/external-login", externalLogin);
authRouter.post("/refresh", refresh);
authRouter.post("/logout", logout);

export default authRouter;
