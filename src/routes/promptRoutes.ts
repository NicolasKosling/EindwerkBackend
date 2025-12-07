import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { draftPrompt, executePrompt } from "../controllers/promptController";

export const promptRouter = Router();

function asyncHandler(fn: any) {
  return function (req: any, res: any, next: any) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

promptRouter.post("/draft", requireAuth, asyncHandler(draftPrompt));
promptRouter.post("/execute", requireAuth, asyncHandler(executePrompt));
