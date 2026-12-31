
import { defineCollection, z } from "astro:content";

const writing = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    language: z.enum(["Hindi", "English"]).default("English"),
    excerpt: z.string().optional(),
    featured: z.boolean().default(false)
  })
});

const blogs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    language: z.enum(["Hindi", "English"]).default("English"),
    excerpt: z.string().optional(),
    featured: z.boolean().default(false),
    blog_type: z.enum(["Public", "Personal"]).default("Public")
  })
});

export const collections = {
  shayari: writing,
  blogs: blogs,
  quotes: writing,
  pages: defineCollection({
    type: "content",
    schema: z.object({
      title: z.string(),
      intro: z.string().optional(),
      instagram_url: z.string().url().optional()
    })
  })
};
