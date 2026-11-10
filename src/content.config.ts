import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

/** News. Romanian only. One file per post in src/content/posts/. */
const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string().optional(),
      publishedAt: z.coerce.date(),
      author: z.string().optional(),
      draft: z.boolean().default(false),
      image: image().optional(),
      /** Extra photographs shown under the text. */
      images: z.array(image()).default([]),
      /** YouTube video ids. */
      videos: z.array(z.string().regex(/^[\w-]{11}$/)).default([]),
    }),
});

/** Long-form pages: src/content/pages/<lang>/<slug>.md. English and Russian files may hold only a translated title and lead. */
const pages = defineCollection({
  loader: glob({ base: "./src/content/pages", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    lead: z.string().optional(),
    /** Position in the "About" menu. */
    order: z.number().default(0),
  }),
});

export const collections = { posts, pages };
