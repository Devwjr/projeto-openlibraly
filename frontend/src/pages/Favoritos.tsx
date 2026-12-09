import { LivroCard } from "../components/books/LivroCard";
import { useFavoritos } from "../hooks/useFavoritos";

export function Favoritos() {
  const { favoritos } = useFavoritos();

  return (
    <main className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Favoritos</h1>

      {favoritos.length === 0 ? (
        <p className="text-gray-400 text-center py-20">
          Você ainda não tem livros favoritos.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoritos.map((livro) => (
            <LivroCard key={livro.id} livro={livro} />
          ))}
        </div>
      )}
    </main>
  );
}
