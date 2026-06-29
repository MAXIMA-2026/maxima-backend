import express from "express";
import mahasiswaUserRouter from "../modules/mahasiswauser/mahasiswauser.router.js";
import externalUserRouter from "../modules/externaluser/externaluser.router.js";
import organisasiRouter from "../modules/organisasi/organisasi.router.js";
import organisatorUserRouter from "../modules/organisatoruser/organisatoruser.router.js";
import externalTicketRouter from "../modules/ticket/external/external.router.js";
import internalTicketRouter from "../modules/ticket/internal/internal.router.js";
import panitiaUserRouter from "../modules/panitiauser/panitiauser.router.js";

const router = express.Router();

router.use("/mahasiswausers", mahasiswaUserRouter);
router.use("/externalusers", externalUserRouter);
router.use("/organisasi", organisasiRouter);
router.use("/organisatorusers", organisatorUserRouter);
router.use("/tickets/external", externalTicketRouter);
router.use("/tickets/internal", internalTicketRouter);
router.use("/panitiausers", panitiaUserRouter);

export default router;
