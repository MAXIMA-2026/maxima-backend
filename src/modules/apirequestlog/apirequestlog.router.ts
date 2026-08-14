import express from "express";
import { DIVISIONS } from "../../constants/division.constants.js";
import authenticate from "../../middlewares/authenticate.middleware.js";
import { authorizeDivisi } from "../../middlewares/authorize.middleware.js";
import { listApiRequestLog } from "./apirequestlog.handler.js";

const apiRequestLogRouter = express.Router();

apiRequestLogRouter.get(
  "/",
  authenticate,
  authorizeDivisi([
    DIVISIONS.Helmsman,
    DIVISIONS.Navigator,
    DIVISIONS.Dockmaster,
    DIVISIONS.Admiral,
  ]),
  listApiRequestLog,
);

export default apiRequestLogRouter;
