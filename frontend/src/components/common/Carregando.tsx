export function Carregando() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
      <p>Carregando livros...</p>
    </div>
  );
}

export function MensagemErro({ mensagem }: { mensagem: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-white">
      <p className="mb-4">{mensagem}</p>
    </div>
  );
}
