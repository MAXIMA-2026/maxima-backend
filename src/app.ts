import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { allowedOrigins } from "./config/frontend.config.js";
import { apiRequestLogger } from "./middlewares/apiRequestLogger.middleware.js";
import router from "./routers/index.js";
import { checkDatabaseConnection } from "./models/index.js";

const app = express();
const TRUSTED_PROXY_HOPS = 0;

app.set("trust proxy", TRUSTED_PROXY_HOPS);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use("/api", apiRequestLogger);
app.use(express.json());
app.use(cookieParser());

app.get("/health/live", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/health/ready", async (_req, res) => {
  const ready = await checkDatabaseConnection();

  if (ready) {
    res.status(200).json({ status: "ready" });
    return;
  }

  res.status(503).json({ status: "not_ready" });
});

app.use("/api", router);

app.use("/api", (req, res) => {
  res.status(404).json({
    message: `API endpoint ${req.method} ${req.originalUrl} was not found.`,
  });
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
