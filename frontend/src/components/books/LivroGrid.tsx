import type { Livro } from "../../types/livros";
import { LivroCard } from "./LivroCard";

interface LivroGridProps {
  livros: Livro[];
}

export function LivroGrid({ livros }: LivroGridProps) {
  if (livros.length === 0) {
    return <p className="text-gray-400 text-center">Nenhum livro encontrado.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {livros.map((livro) => (
        <LivroCard key={livro.id} livro={livro} />
      ))}
    </div>
  );
}
