import express from "express";

const app = express();

import morgan from "morgan";

import helmet from "helmet";
import cors from "cors";

import { rateLimit } from "express-rate-limit";

import { errorHandler } from "./middleware/errorHandler.js";

import fs from "fs";
import path from "path";

app.use(
  morgan("dev", {
    skip: function (req, res) {
      return res.statusCode < 400;
    },
  })
);

const logsPath = path.join(import.meta.dirname, "../logs");

if (!fs.existsSync(logsPath)) fs.mkdirSync(logsPath, { recursive: true });

app.use(
  morgan("common", {
    stream: fs.createWriteStream(path.join(logsPath, "access.log"), {
      flags: "a",
    }),
  })
);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(cors());

const passedOptions = {
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  ipv6Subnet: 56,
};

app.use(rateLimit(passedOptions));

app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ ok: true });
});

app.use((req, res) => {
  const NOT_FOUND = 404;

  res.status(NOT_FOUND).json({ error: "Not Found" });
});

app.use(errorHandler);

export default app;
