import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getHistory } from "../controllers/historyController";

export const historyRouter = Router();

historyRouter.get("/", requireAuth, getHistory);
