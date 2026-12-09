import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { buscarDetalhesLivro } from "../services/openLibraria";
import { baixarPdf } from "../services/pdf";
import { PdfViewer } from "../components/pdf/PdfViewer";
import { Carregando } from "../components/common/Carregando";

export function DetalhesLivro() {
  const { id } = useParams<{ id: string }>();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["detalhes-livro", id],
    queryFn: ({ signal }) => buscarDetalhesLivro(id ?? "", signal),
    enabled: !!id,
    retry: 1,
  });

  const [pdfAberto, setPdfAberto] = useState(false);

  const URL_PDF_EXEMPLO =
    "https://raw.githubusercontent.com/mozilla/pdf.js/legacy/test/pdfs/tracemonkey.pdf";

  if (isLoading) return <Carregando />;
  if (isError) return <p className="text-white">{error.message}</p>;

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Detalhes do livro
      </h1>

      <div className="flex items-center justify-between mb-6">
        <div className="bg-[#111111] rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-semibold mb-2">{data?.titulo ?? ""}</h2>
          <p className="text-gray-400 mb-4">ID: {id}</p>
          {data && data.assuntos.length > 0 && (
            <>
              <p className="font-semibold mb-2">Assuntos</p>
              <ul className="flex flex-wrap gap-2">
                {data.assuntos.map((assunto) => (
                  <li
                    key={assunto}
                    className="px-3 py-1 bg-white/10 rounded text-white text-sm border border-white/20"
                  >
                    {assunto}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => baixarPdf(URL_PDF_EXEMPLO, `${id}.pdf`)}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition text-sm font-medium"
          >
            <Download className="w-4 h-4" /> Baixar PDF
          </button>
          <button
            onClick={() => setPdfAberto(true)}
            className="flex items-center gap-2 px-4 py-2 border border-white/20 text-white rounded-lg hover:bg-white/10 transition text-sm font-medium"
          >
            <Eye className="w-4 h-4" /> Ler PDF
          </button>
        </div>
      </div>

      {pdfAberto && (
        <PdfViewer
          url={URL_PDF_EXEMPLO}
          titulo={data?.titulo ?? "Documento"}
          onClose={() => setPdfAberto(false)}
        />
      )}
    </main>
  );
}
