import { z } from "zod";

export const LivroSchema = z.object({
  id: z.string().min(1),
  titulo: z.string().min(1),
  autores: z.array(z.string()),
  anoPublicacao: z.number().int().optional(),
  idCapa: z.number().int().optional(),
  edicaoContagem: z.number().int().optional(),
});

export const FavoritosSchema = z.array(LivroSchema);

export type LivroValidado = z.infer<typeof LivroSchema>;

export const OpenLibraryLivroSchema = z.object({
  key: z.string(),
  title: z.string(),
  author_name: z.array(z.string()).optional(),
  first_publish_year: z.number().optional(),
  cover_i: z.number().optional(),
  edition_count: z.number().optional(),
});

export const OpenLibraryResponseSchema = z.object({
  num_found: z.number(),
  docs: z.array(OpenLibraryLivroSchema),
});
