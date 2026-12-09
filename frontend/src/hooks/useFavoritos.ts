import { useEffect, useState } from "react";
import type { Livro } from "../types/livros";
import { FavoritosSchema } from "../schemas/livrosSchema";

const STORAGE_KEY = "bookcatalog:favoritos";

function carregarFavoritos(): Livro[] {
  try {
    const raw: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]"
    );

    const validado = FavoritosSchema.parse(raw);

    return validado.map((item) => ({
      id: item.id,
      titulo: item.titulo,
      autores: item.autores,
      ...(item.anoPublicacao !== undefined
        ? { anoPublicacao: item.anoPublicacao }
        : {}),
      ...(item.idCapa !== undefined
        ? { idCapa: item.idCapa }
        : {}),
      ...(item.edicaoContagem !== undefined
        ? { edicaoContagem: item.edicaoContagem }
        : {}),
    }));
  } catch {
    return [];
  }
}

export function useFavoritos() {
  const [favoritos, setFavoritos] =
    useState<Livro[]>(carregarFavoritos);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(favoritos)
    );
  }, [favoritos]);

  function adicionarFavorito(livro: Livro) {
    setFavoritos((atual) => {
      if (atual.some((item) => item.id === livro.id)) {
        return atual;
      }

      return [...atual, livro];
    });
  }

  function removerFavorito(id: string) {
    setFavoritos((atual) =>
      atual.filter((livro) => livro.id !== id)
    );
  }

  function isFavorito(id: string) {
    return favoritos.some((livro) => livro.id === id);
  }

  return {
    favoritos,
    adicionarFavorito,
    removerFavorito,
    isFavorito,
  };
}
