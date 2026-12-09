import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import pdfWorker from "pdfjs-dist/build/pdf.worker.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

interface PdfViewerProps {
  url: string;
  titulo: string;
  onClose: () => void;
  className?: string;
}

export function PdfViewer({ url, titulo, onClose, className }: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-sm ${
        className ?? ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Visualizador de PDF — ${titulo}`}
    >
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          aria-label="Fechar visualizador"
        >
          <span className="text-[24px] leading-none">✕</span>
        </button>
      </div>
      <div className="flex h-full items-center justify-center p-4">
        <div className="max-w-[900px] w-full bg-[#111111] rounded-xl border border-white/20 shadow-2xl flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="text-sm text-gray-400 truncate">
              {titulo}
            </span>
            <div className="flex gap-2">
              <button
                disabled={pageNumber <= 1}
                onClick={() =>
                  setPageNumber((p) => Math.max(1, p - 1))
                }
                className="px-3 py-1 text-xs text-gray-300 hover:text-white disabled:opacity-50"
              >
                Anterior
              </button>
              <span className="text-xs text-gray-600">
                {pageNumber} / {numPages}
              </span>
              <button
                disabled={pageNumber >= numPages || numPages === 0}
                onClick={() =>
                  setPageNumber((p) => Math.min(numPages, p + 1))
                }
                className="px-3 py-1 text-xs text-gray-300 hover:text-white disabled:opacity-50"
              >
                Próxima
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-6">
            <Document
              file={url}
              onLoadSuccess={onDocumentLoadSuccess}
              className="mx-auto"
              loading={<p className="text-center text-gray-400">Carregando PDF…</p>}
            >
              <Page
                pageNumber={pageNumber}
                width={900}
                className="mx-auto"
                renderTextLayer={true}
              />
            </Document>
          </div>
        </div>
      </div>
    </div>
  );
}
