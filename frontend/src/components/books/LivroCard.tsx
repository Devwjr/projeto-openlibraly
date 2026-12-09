import type { Livro } from "../../types/livros";
import { useState, useEffect } from "react";
import { Download, Eye } from "lucide-react";
import { baixarPdf } from "../../services/pdf";
import { PdfViewer } from "../pdf/PdfViewer";
import {
  resolverUrlPdfBaixeLivros,
  buscarLivroPorTitulo,
} from "../../services/baixelivros";

const cacheResolucao = new Map<string, Promise<string | null>>();

function resolverUrlPdfPorTitulo(titulo: string): Promise<string | null> {
  const chave = `titulo:${titulo}`;
  if (cacheResolucao.has(chave)) {
    return cacheResolucao.get(chave)!;
  }

  const promessa = (async () => {
    const busca = await buscarLivroPorTitulo(titulo);
    if (!busca) return null;
    const info = await resolverUrlPdfBaixeLivros(busca.slug);
    return info ? info.urlPdf : null;
  })();

  cacheResolucao.set(chave, promessa);
  return promessa;
}

interface LivroCardProps {
  livro: Livro;
  onFavorito?: (livro: Livro) => void;
}

export function LivroCard({
  livro,
  onFavorito,
}: LivroCardProps) {
  const urlCapa = livro.idCapa
    ? `https://covers.openlibrary.org/b/id/${livro.idCapa}-M.jpg`
    : null;

  const [urlPdf, setUrlPdf] = useState<string | null>(livro.urlPdf ?? null);
  const [carregandoPdf, setCarregandoPdf] = useState(
    !!livro.titulo && !livro.urlPdf
  );
  const [pdfAberto, setPdfAberto] = useState(false);

  useEffect(() => {
    if (urlPdf) return;
    if (!livro.titulo) return;

    resolverUrlPdfPorTitulo(livro.titulo).then((url) => {
      setUrlPdf(url);
      setCarregandoPdf(false);
    });
  }, [livro.titulo, urlPdf]);

  return (
    <article className="bg-[#111111] rounded-xl p-4 border border-white/10 hover:border-white/50 transition">

      {urlCapa ? (
        <img
          src={urlCapa}
          alt={`Capa de ${livro.titulo}`}
          className="w-full h-64 object-cover rounded-lg mb-4"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-64 bg-[#222222] rounded-lg flex items-center justify-center mb-4 text-gray-500 text-sm">
          Sem capa disponível
        </div>
      )}

      <h2 className="font-semibold text-lg mb-2 line-clamp-2">
        {livro.titulo}
      </h2>

      <p className="text-gray-400 text-sm mb-2">
        {livro.autores.join(", ") || "Autor desconhecido"}
      </p>

      <p className="text-gray-500 text-xs mb-4">
        {livro.anoPublicacao ?? "Ano desconhecido"}
      </p>

      <div className="flex flex-col gap-2">
        {urlPdf && (
          <>
            <button
              onClick={() => baixarPdf(urlPdf, `${livro.titulo}.pdf`)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition text-sm font-medium"
            >
              <Download className="w-4 h-4" /> Baixar PDF
            </button>
            <button
              onClick={() => setPdfAberto(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-white/20 text-white rounded-lg hover:bg-white/10 transition text-sm font-medium"
            >
              <Eye className="w-4 h-4" /> Ler PDF
            </button>
          </>
        )}

        {!urlPdf && carregandoPdf && (
          <button
            disabled
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg text-sm font-medium"
          >
            Buscando PDF…
          </button>
        )}

        {!urlPdf && !carregandoPdf && (
          <button
            disabled
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg text-sm font-medium opacity-50 cursor-not-allowed"
          >
            PDF não disponível
          </button>
        )}

        <button
          onClick={() => onFavorito?.(livro)}
          className="w-full bg-white text-black rounded-lg p-2 text-sm font-medium transition hover:bg-[#f5f5f5]"
        >
          Adicionar aos favoritos
        </button>
      </div>

      {urlPdf && pdfAberto && (
        <PdfViewer
          url={urlPdf}
          titulo={livro.titulo}
          onClose={() => setPdfAberto(false)}
        />
      )}
    </article>
  );
}
