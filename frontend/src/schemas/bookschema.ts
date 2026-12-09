import { z } from "zod";

export const OpenLibraryBookSchema = z.object({
  key: z.string(),
  title: z.string(),

  author_name: z.array(z.string()).optional(),

  first_publish_year: z.number().optional(),

  cover_i: z.number().optional(),

  edition_count: z.number().optional(),
});

export const OpenLibraryResponseSchema = z.object({
  num_found: z.number(),
  docs: z.array(OpenLibraryBookSchema),
});