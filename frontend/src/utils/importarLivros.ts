import type { Livro } from "../types/livros";

const BASE_URL = "https://openlibrary.org";

interface ResultadoImportacao {
  id: string;
  status: "sucesso" | "falhou" | "duplicado";
  erro?: string;
}

async function buscarDetalhesObra(
  livro: Livro,
  signal: AbortSignal
): Promise<void> {
  const init: RequestInit = {};
  init.signal = signal;

  const response = await fetch(
    `${BASE_URL}${livro.id}.json`,
    init
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  await response.json();
}

export async function importarLivros(
  livros: Livro[],
  existentes: Set<string>,
  concorrencia = 3,
  signal?: AbortSignal
): Promise<ResultadoImportacao[]> {

  const resultados: ResultadoImportacao[] =
    new Array(livros.length);

  let proximoIndice = 0;

  async function worker() {
    while (true) {
      signal?.throwIfAborted();

      const indice = proximoIndice++;

      if (indice >= livros.length) return;

      const livro = livros[indice]!;

      if (existentes.has(livro.id)) {
        resultados[indice] = {
          id: livro.id,
          status: "duplicado",
        };
        continue;
      }

      try {
        await buscarDetalhesObra(
          livro,
          signal ?? new AbortController().signal
        );

        signal?.throwIfAborted();

        resultados[indice] = {
          id: livro.id,
          status: "sucesso",
        };
      } catch (erro) {
        if (signal?.aborted) {
          throw erro;
        }

        resultados[indice] = {
          id: livro.id,
          status: "falhou",
          erro: erro instanceof Error
            ? erro.message
            : "Erro desconhecido",
        };
      }
    }
  }

  await Promise.all(
    Array.from(
      { length: Math.min(concorrencia, livros.length) },
      () => worker()
    )
  );

  return resultados;
}
