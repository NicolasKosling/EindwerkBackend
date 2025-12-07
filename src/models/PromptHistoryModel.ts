import mongoose from "mongoose";

const promptHistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  templateId: { type: mongoose.Schema.Types.ObjectId, ref: "PromptTemplate" },
  parameters: Object,
  aiPrompt: String,
  aiResponse: String,
  createdAt: { type: Date, default: Date.now },
});

export const PromptHistory = mongoose.model(
  "PromptHistory",
  promptHistorySchema
);
