interface BuscaLivroProps {
  value: string;
  onChange: (value: string) => void;
}

export function BuscaLivro({
  value,
  onChange,
}: BuscaLivroProps) {

  return (
    <input
      type="search"
      value={value}
      onChange={(evento) =>
        onChange(evento.target.value)
      }
      placeholder="Pesquisar livros ou autores..."
      className="w-full p-4 rounded-xl bg-[#111111] border border-white/10 outline-none focus:border-white text-white placeholder-gray-500"
    />
  );
}
