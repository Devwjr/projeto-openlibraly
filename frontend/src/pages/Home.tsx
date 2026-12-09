import { useState } from "react";
import { BuscaLivro } from "../components/books/BuscaLivro";
import { LivroGrid } from "../components/books/LivroGrid";
import { Carregando } from "../components/common/Carregando";
import { useLivros } from "../hooks/useLivros";

export function Home() {
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);

  const {
    data,
    isLoading,
    isError,
    error,
  } = useLivros(busca, pagina);

  function lidarBusca(valor: string) {
    setBusca(valor);
    setPagina(1);
  }

  return (
    <main className="max-w-7xl mx-auto p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold">Catálogo de Livros</h1>
        <p className="text-gray-400 mt-2">
          Explore o universo dos livros.
        </p>
      </header>

      <BuscaLivro
        value={busca}
        onChange={lidarBusca}
      />

      <section className="mt-8">
        {isLoading && <Carregando />}

        {isError && <p className="text-white">{error.message}</p>}

        {data && (
          <>
            <p className="text-gray-400 mb-6">
              {data.total} livros encontrados
            </p>

            <LivroGrid livros={data.livros} />

            <div className="flex gap-4 justify-center mt-10">
              <button
                disabled={pagina <= 1}
                onClick={() => setPagina((p) => p - 1)}
                className="px-5 py-2 bg-white text-black rounded disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Anterior
              </button>

              <span className="py-2">
                Página {pagina}
              </span>

              <button
                disabled={pagina * 20 >= data.total}
                onClick={() => setPagina((p) => p + 1)}
                className="px-5 py-2 bg-white text-black rounded disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Próxima
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
