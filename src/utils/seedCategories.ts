import { PromptCategory } from "../models/PromptCategoryModel";

const defaultCategories = [
  { name: "Writing", description: "Creative and business writing" },
  { name: "Coding", description: "Programming-related prompts" },
  { name: "Business", description: "Business/marketing tasks" },
  { name: "Social Media", description: "Posts, captions, engagement" },
  { name: "Education", description: "Learning and study help" },
];

export const seedCategories = async () => {
  for (const cat of defaultCategories) {
    const exists = await PromptCategory.findOne({ name: cat.name });
    if (!exists) await PromptCategory.create(cat);
  }
};
