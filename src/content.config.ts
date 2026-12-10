import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";
import { categories } from "./lib/content/categories";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content" }),
  schema: z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    titleEn: z.string().min(1),
    description: z.string().min(1),
    category: z.enum(categories.map((category) => category.id)),
    tags: z.array(z.string()).default([]),
    difficulty: z.enum(["beginner", "intermediate", "advanced"]),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    relatedArticles: z.array(z.string()).default([]),
    status: z.enum(["draft", "published"]),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.url().optional(),
          note: z.string().optional(),
        }),
      )
      .default([]),
    instrument: z
      .object({
        brand: z.string().optional(),
        model: z.string().optional(),
        year: z.number().int().optional(),
        synthesisType: z.string().optional(),
        softwareEmulations: z.array(z.string()).optional(),
        manual: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { articles };
