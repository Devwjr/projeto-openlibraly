import { OpenLibraryResponseSchema } from "../schemas/bookSchema";

import type {
  Book,
  BookSearchResult,
} from "../types/livros";

const API_URL = "https://openlibrary.org";

export async function searchBooks(
  query: string,
  page = 1,
  signal?: AbortSignal
): Promise<BookSearchResult> {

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

  const response = await fetch(
    `${API_URL}/search.json?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      `Erro na API: ${response.status}`
    );
  }

  const rawData: unknown = await response.json();

  const validatedData =
    OpenLibraryResponseSchema.parse(rawData);

  const books: Book[] = validatedData.docs.map(
    (item) => ({
      id: item.key,
      title: item.title,
      authors: item.author_name ?? [],
      ...(item.first_publish_year !== undefined && {
        publishedYear: item.first_publish_year,
      }),
      ...(item.cover_i !== undefined && {
        coverId: item.cover_i,
      }),
      ...(item.edition_count !== undefined && {
        editionCount: item.edition_count,
      }),
    })
  );

  return {
    livros,
    total: validatedData.num_found,
    page,
  };
}