
import 'dotenv/config';
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import { AUTH_CONFIG } from "./config/authConfig.js";

const app = express();

app.use(helmet());

app.use(cors({
  origin(origin, callback) {
    if (!origin || AUTH_CONFIG.allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  credentials: true,
}));

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "GIVEAWAY API is running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "GIVEAWAY backend is healthy"
  });
});

export default app;
