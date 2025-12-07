import { Request, Response } from "express";
import { PromptCategory } from "../models/PromptCategoryModel";

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await PromptCategory.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
};
