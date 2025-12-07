import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import { authRouter } from "./routes/authRoutes";
import { categoryRouter } from "./routes/categoryRoutes";
import { templateRouter } from "./routes/templateRoutes";
import { promptRouter } from "./routes/promptRoutes";
import { historyRouter } from "./routes/historyRoutes";
import { seedCategories } from "./utils/seedCategories";

const app = express();

const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/templates", templateRouter);
app.use("/api/prompts", promptRouter);
app.use("/api/history", historyRouter);

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI!).then(async () => {
  await seedCategories();
  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
  });
});
