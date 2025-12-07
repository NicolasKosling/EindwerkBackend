import mongoose from "mongoose";

// Parameter schema for structured parameter objects
const parameterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  label: { type: String }, // optional (keep for future use, matches your current model)
  type: { type: String }, // optional (for field type in frontend forms)
  defaultValue: { type: String }, // optional (for prefill/default in forms)
  description: { type: String }, // NEW: to support seed templates with "description"
});

// Main prompt template schema
const promptTemplateSchema = new mongoose.Schema({
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PromptCategory",
    required: true,
  },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // null if global
  name: { type: String, required: true },
  description: String,
  templateString: { type: String, required: true },
  parameters: [parameterSchema], // now uses the sub-schema
  createdAt: { type: Date, default: Date.now },
});

export const PromptTemplate = mongoose.model(
  "PromptTemplate",
  promptTemplateSchema
);
