import { Request, Response } from "express";
import { PromptHistory } from "../models/PromptHistoryModel";
import { PromptTemplate } from "../models/PromptTemplateModel";

export const getHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const history = await PromptHistory.find({ userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    // Get all unique templateIds in history
    const templateIds = history.map((h) => h.templateId ?? "").filter(Boolean);

    const templates = await PromptTemplate.find({
      _id: { $in: templateIds },
    }).lean();
    const templateMap = Object.fromEntries(
      templates.map((tpl) => [tpl._id.toString(), tpl.name])
    );

    // Add templateName to each history entry
    const historyWithNames = history.map((h) => {
      const templateId = h.templateId?.toString();
      return {
        ...h,
        templateName: templateId ? templateMap[templateId] : h.templateId,
      };
    });

    res.json(historyWithNames);
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
};
