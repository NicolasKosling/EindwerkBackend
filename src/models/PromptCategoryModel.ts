import mongoose from "mongoose";

const promptCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
});

export const PromptCategory = mongoose.model(
  "PromptCategory",
  promptCategorySchema
);
