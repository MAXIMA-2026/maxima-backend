import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import router from "./routers/index.js";
import { checkDatabaseConnection } from "./models/index.js";

const app = express();

const allowedOrigins = process.env.FRONTEND_URL
  ? [process.env.FRONTEND_URL]
  : ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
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

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
