import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import {
  getTemplates,
  createTemplate,
  updateTemplate,
  deleteTemplate,
} from "../controllers/templateController";

export const templateRouter = Router();

// Helper to wrap async route handlers and pass errors to next()
const asyncHandler = (fn: any) => (req: any, res: any, next: any) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

templateRouter.get("/:categoryId", requireAuth, asyncHandler(getTemplates));
templateRouter.post("/", requireAuth, asyncHandler(createTemplate));
templateRouter.put("/:id", requireAuth, asyncHandler(updateTemplate));
templateRouter.delete("/:id", requireAuth, asyncHandler(deleteTemplate));
