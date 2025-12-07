import { Request, Response } from "express";
import { PromptTemplate } from "../models/PromptTemplateModel";

export const getTemplates = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { categoryId } = req.params;
    const templates = await PromptTemplate.find({
      categoryId,
      $or: [{ ownerId: null }, { ownerId: userId }],
    });
    res.json(templates);
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
};

export const createTemplate = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { categoryId, name, description, templateString, parameters } =
      req.body;
    if (!categoryId || !name || !templateString)
      return res.status(400).json({ message: "Missing fields." });
    const template = await PromptTemplate.create({
      categoryId,
      ownerId: userId,
      name,
      description,
      templateString,
      parameters,
    });
    res.status(201).json(template);
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
};

export const updateTemplate = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;
    const template = await PromptTemplate.findOneAndUpdate(
      { _id: id, ownerId: userId },
      req.body,
      { new: true }
    );
    if (!template) return res.status(403).json({ message: "Not allowed." });
    res.json(template);
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
};

export const deleteTemplate = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;
    const result = await PromptTemplate.deleteOne({ _id: id, ownerId: userId });
    if (result.deletedCount === 0)
      return res.status(403).json({ message: "Not allowed." });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
};
