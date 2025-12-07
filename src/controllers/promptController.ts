import { Request, Response } from "express";
import { PromptTemplate } from "../models/PromptTemplateModel";
import { PromptHistory } from "../models/PromptHistoryModel";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const draftPrompt = async (req: Request, res: Response) => {
  try {
    const { templateId, parameters } = req.body;
    const template = await PromptTemplate.findById(templateId);
    if (!template)
      return res.status(404).json({ message: "Template not found" });

    const paramDesc = Object.entries(parameters)
      .map(([k, v]) => `${k}: ${v}`)
      .join(", ");
    const metaPrompt = `You are an expert prompt engineer assisting the user with creating a prompt that has the best chance of generating the desired response. Given these parameters: ${paramDesc}, and the use case: "${template.templateString}", write the best possible ChatGPT prompt for this use case.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: metaPrompt }],
      max_tokens: 400,
    });
    const aiPrompt = completion.choices[0].message?.content || "";

    res.json({ aiPrompt });
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : String(err);
    res.status(500).json({ message: "OpenAI error.", error: errorMessage });
  }
};

export const executePrompt = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { templateId, parameters, aiPrompt } = req.body;

    // TODO: Add usage limit logic here if desired

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: aiPrompt }],
      max_tokens: 600,
    });
    const aiResponse = completion.choices[0].message?.content || "";

    await PromptHistory.create({
      userId,
      templateId,
      parameters,
      aiPrompt,
      aiResponse,
      createdAt: new Date(),
    });

    res.json({ aiResponse });
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : String(err);
    res.status(500).json({ message: "OpenAI error.", error: errorMessage });
  }
};
