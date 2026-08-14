import express from "express";
import authRouter from "../modules/auth/auth.router.js";
import mahasiswaUserRouter from "../modules/mahasiswauser/mahasiswauser.router.js";
import externalUserRouter from "../modules/externaluser/externaluser.router.js";
import midtransRouter from "../modules/midtrans/midtrans.router.js";
import organisasiRouter from "../modules/organisasi/organisasi.router.js";
import organisatorUserRouter from "../modules/organisatoruser/organisatoruser.router.js";
import externalTicketRouter from "../modules/ticket/external/external.router.js";
import internalTicketRouter from "../modules/ticket/internal/internal.router.js";
import ticketRouter from "../modules/ticket/ticket.router.js";
import panitiaUserRouter from "../modules/panitiauser/panitiauser.router.js";
import featureFlagRouter from "../modules/featureflag/featureflag.router.js";
import statesRouter from "../modules/states/states.router.js";
import stateregistrationRouter from "../modules/stateregistration/stateregistration.router.js";
import apiRequestLogRouter from "../modules/apirequestlog/apirequestlog.router.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/maxima-midtrans", midtransRouter);
router.use("/mahasiswausers", mahasiswaUserRouter);
router.use("/externalusers", externalUserRouter);
router.use("/organisasi", organisasiRouter);
router.use("/organisatorusers", organisatorUserRouter);
router.use("/tickets", ticketRouter);
router.use("/tickets/external", externalTicketRouter);
router.use("/tickets/internal", internalTicketRouter);
router.use("/panitiausers", panitiaUserRouter);
router.use("/feature-flags", featureFlagRouter);
router.use("/states", statesRouter);
router.use("/stateregistrations", stateregistrationRouter);
router.use("/request-logs", apiRequestLogRouter);

export default router;
