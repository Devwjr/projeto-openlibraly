import { useQuery } from "@tanstack/react-query";
import { buscarLivros } from "../services/openLibraria";

export function useLivros(
  query: string,
  page = 1
) {
  return useQuery({
    queryKey: ["livros", query, page],

    queryFn: ({ signal }) =>
      buscarLivros(query, page, signal),

    enabled: query.trim().length >= 2,

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
}
