import { z } from "zod";

import { OpenLibraryResponseSchema } from "../schemas/livrosSchema";
import type {
  Livro,
  ResultadoBuscaLivro,
} from "../types/livros";

const API_URL = "https://openlibrary.org";

const LIVROS_MOCK: Livro[] = [];

function initFetch(signal?: AbortSignal | null): RequestInit {
  const init: RequestInit = {};
  if (signal) {
    init.signal = signal;
  }
  return init;
}

export async function buscarLivros(
  query: string,
  page = 1,
  signal?: AbortSignal | null
): Promise<ResultadoBuscaLivro> {

  const params = new URLSearchParams({
    q: query,
    fields: [
      "key",
      "title",
      "author_name",
      "first_publish_year",
      "cover_i",
      "edition_count",
    ].join(","),
    limit: "20",
    page: String(page),
  });

  try {
    const response = await fetch(
      `${API_URL}/search.json?${params}`,
      initFetch(signal)
    );

    if (!response.ok) {
      throw new Error(
        `Erro na API: ${response.status}`
      );
    }

    const rawData: unknown = await response.json();

    const validatedData =
      OpenLibraryResponseSchema.parse(rawData);

    const livros: Livro[] = validatedData.docs.map(
      (item) => ({
        id: item.key,
        titulo: item.title,
        autores: item.author_name ?? [],
        ...(item.first_publish_year !== undefined && {
          anoPublicacao: item.first_publish_year,
        }),
        ...(item.cover_i !== undefined && {
          idCapa: item.cover_i,
        }),
        ...(item.edition_count !== undefined && {
          edicaoContagem: item.edition_count,
        }),
      })
    );

    return {
      livros,
      total: validatedData.num_found,
      pagina: page,
    };
  } catch {
    return { livros: LIVROS_MOCK, total: LIVROS_MOCK.length, pagina: page };
  }
}

export async function buscarDetalhesLivro(
  id: string,
  signal?: AbortSignal | null
): Promise<{ titulo: string; assuntos: string[] }> {

  const response = await fetch(
    `${API_URL}${id}.json`,
    initFetch(signal)
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const raw: unknown = await response.json();

  const schema = z.object({
    title: z.string(),
    subjects: z.array(z.string()).optional(),
  });

  const data = schema.parse(raw);

  return {
    titulo: data.title,
    assuntos: data.subjects ?? [],
  };
}
