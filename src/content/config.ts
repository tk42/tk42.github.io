import { defineCollection, z } from "astro:content";

// Tags can be a comma-separated string or an array of strings
const tagsSchema = z
  .union([z.string(), z.array(z.string())])
  .nullable()
  .optional()
  .transform((val) => {
    if (!val) return [];
    if (Array.isArray(val)) return val.map(String);
    return val.split(",").map((t: string) => t.trim());
  });

// YAML parses unquoted `date: 2024-05-22` into a Date object; normalize to "YYYY-MM-DD"
// so that string comparison sorts chronologically.
const dateSchema = z
  .union([z.date(), z.string()])
  .nullable()
  .optional()
  .transform((val) => {
    if (!val) return undefined;
    if (val instanceof Date) {
      return isNaN(val.getTime()) ? undefined : val.toISOString().slice(0, 10);
    }
    const s = val.trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
    const d = new Date(s);
    return isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
  });

const commonSchema = z.object({
  title: z.string(),
  date: dateSchema,
  tags: tagsSchema,
  feed: z.enum(["show", "hide"]).optional(),
  publish: z.boolean().optional().default(true),
  "content-type": z.string().optional(),
  format: z.string().optional(),
});

const notes = defineCollection({
  type: "content",
  schema: commonSchema,
});

const memos = defineCollection({
  type: "content",
  schema: commonSchema,
});

export const collections = { notes, memos };
