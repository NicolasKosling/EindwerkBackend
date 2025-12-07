import mongoose from "mongoose";
import dotenv from "dotenv";
import { PromptTemplate } from "../models/PromptTemplateModel";
import { PromptCategory } from "../models/PromptCategoryModel";

// Load env variables
dotenv.config();

const templates = [
  // Writing
  {
    categoryName: "Writing",
    name: "Professional Email Writer",
    description: "Write a professional email for any situation.",
    parameters: [
      { name: "Recipient Name", description: "Who is the email for?" },
      { name: "Topic", description: "What is the email about?" },
      { name: "Tone", description: "Formal, Friendly, Urgent..." },
    ],
    templateString: "Write a {Tone} email to {Recipient Name} about {Topic}.",
  },
  {
    categoryName: "Writing",
    name: "Blog Post Generator",
    description: "Generate a detailed blog post given a topic and keywords.",
    parameters: [
      { name: "Topic", description: "Subject of the blog post" },
      { name: "Keywords", description: "Keywords to include" },
    ],
    templateString:
      "Write a blog post about {Topic} including these keywords: {Keywords}.",
  },

  // Coding
  {
    categoryName: "Coding",
    name: "Bug Fixer",
    description: "Find and fix a bug in a code snippet.",
    parameters: [
      { name: "Language", description: "Programming language" },
      { name: "Bug Description", description: "Describe the bug" },
      { name: "Code", description: "Paste your code here" },
    ],
    templateString:
      "You are a {Language} expert. Given this code: {Code}, and bug: {Bug Description}, fix it.",
  },
  {
    categoryName: "Coding",
    name: "Code Reviewer",
    description: "Get a code review for best practices.",
    parameters: [
      { name: "Language", description: "Programming language" },
      { name: "Code", description: "Paste your code here" },
    ],
    templateString:
      "Review this {Language} code and suggest improvements: {Code}",
  },

  // Business
  {
    categoryName: "Business",
    name: "Elevator Pitch Creator",
    description: "Generate a concise business pitch for your idea.",
    parameters: [
      { name: "Business Idea", description: "Describe your idea" },
      { name: "Audience", description: "Who is it for?" },
    ],
    templateString:
      "Create an elevator pitch for {Business Idea} aimed at {Audience}.",
  },

  // Social Media
  {
    categoryName: "Social Media",
    name: "Instagram Caption Writer",
    description: "Create engaging Instagram captions for your post.",
    parameters: [
      { name: "Post Description", description: "Describe your post" },
      { name: "Hashtags", description: "Relevant hashtags" },
    ],
    templateString:
      "Write an Instagram caption for: {Post Description} using hashtags: {Hashtags}",
  },

  // Education
  {
    categoryName: "Education",
    name: "Study Plan Generator",
    description: "Generate a custom study plan for your subject.",
    parameters: [
      { name: "Subject", description: "What do you want to study?" },
      { name: "Weeks", description: "How many weeks to plan for?" },
    ],
    templateString: "Create a {Weeks}-week study plan to master {Subject}.",
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    console.log("Connected to MongoDB for template seeding");

    // 1) Load all categories from DB
    const categories = await PromptCategory.find({});
    const categoryMap = new Map(categories.map((c) => [c.name, c._id]));

    // 2) Map categoryName -> categoryId
    const docs = templates.map((tpl) => {
      const { categoryName, ...rest } = tpl;
      const categoryId = categoryMap.get(categoryName);

      if (!categoryId) {
        throw new Error(
          `No category found with name '${categoryName}'. ` +
            `Make sure seedCategories has run and the names match.`
        );
      }

      return {
        ...rest,
        categoryId,
      };
    });

    // 3) Replace existing templates
    await PromptTemplate.deleteMany({});
    await PromptTemplate.insertMany(docs);

    console.log("Seeded prompt templates!");
    process.exit(0);
  } catch (err) {
    console.error("Error seeding templates:", err);
    process.exit(1);
  }
};

seed();
