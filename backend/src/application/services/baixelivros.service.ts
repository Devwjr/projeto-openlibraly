import { execFile } from "child_process";
import { promisify } from "util";

export interface LivroPdfInfo {
  slug: string;
  titulo: string;
  urlPdf: string;
}

export interface LivroBusca {
  slug: string;
  titulo: string;
}

const execFileAsync = promisify(execFile);

export function extrairParametroUrl(html: string, nome: string): string | null {
  const regex = new RegExp(
    `(?:[?&]|&#038;|&#38;|&amp;)${nome}=([^&"'\\s]+)`,
    "ig"
  );
  let melhor: string | null = null;
  for (const match of html.matchAll(regex)) {
    try {
      const decodificado = decodeURIComponent(match[1]);
      if (
        decodificado.startsWith("http://") ||
        decodificado.startsWith("https://")
      ) {
        melhor = decodificado;
        break;
      }
    } catch {
      continue;
    }
  }
  return melhor;
}

function extrairTitulo(html: string): string | null {
  const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/is);
  if (h1Match?.[1]) {
    return h1Match[1].replace(/<[^>]*>/g, "").trim();
  }
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/is);
  if (titleMatch?.[1]) {
    return titleMatch[1].replace(/\s*\|\s*Baixe Livros.*$/i, "").trim();
  }
  return null;
}

export async function fetchHtml(url: string): Promise<string> {
  const { stdout } = await execFileAsync("curl", [
    "-s",
    "-L",
    "--compressed",
    "-A",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "-H",
    "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "-H",
    "Accept-Language: pt-BR,pt;q=0.9",
    "-H",
    "Referer: https://www.baixelivros.com.br/",
    url,
  ]);
  return stdout;
}

export async function extrairInfoPdfDoLivro(
  slug: string
): Promise<LivroPdfInfo | null> {
  const url = `https://www.baixelivros.com.br/${slug.startsWith("/") ? slug.slice(1) : slug}`;

  let html: string;
  try {
    html = await fetchHtml(url);
  } catch {
    return null;
  }

  if (!html || html.length < 100) {
    return null;
  }

  const urlPdf = extrairParametroUrl(html, "pdf");
  if (!urlPdf) {
    return null;
  }

  const titulo = extrairTitulo(html) || slug;

  return {
    slug,
    titulo,
    urlPdf,
  };
}

export async function buscarLivroPorTitulo(
  termo: string
): Promise<LivroBusca | null> {
  const url = `https://www.baixelivros.com.br/?s=${encodeURIComponent(termo)}`;

  let html: string;
  try {
    html = await fetchHtml(url);
  } catch {
    return null;
  }

  if (!html || html.length < 100) {
    return null;
  }

  const regex = /href="([^"]*baixelivros\.com\.br\/[^"]+)"/gi;
  let primeiro: string | null = null;
  const ignorados = [
    "xmlrpc",
    "wp-",
    "feed",
    "trackback",
    "comment",
    "category",
    "tag",
    "author",
    "page",
    "search",
    "media",
    "wp-content",
    "assets",
    "download-gratuito",
    "biblioteca",
    "acervo",
    "licenca",
    "dominio-publico",
    "trending",
    "recomendados",
    "upload",
    "acessibilidade",
    "termos-de-uso",
    "politica-de-privacidade",
    "direitos-autorais",
    "status",
    "na-midia",
    "trabalhe-conosco",
    "editoras",
    "apoie",
    "feedback",
    "suporte-direitos-autorais",
    "licencas",
    "anuncie",
    "fale-conosco",
  ];
  const extensoesBloqueadas = [
    ".png",
    ".jpg",
    ".jpeg",
    ".webp",
    ".svg",
    ".ico",
    ".css",
    ".js",
    ".woff",
    ".woff2",
    ".ttf",
    ".pdf",
  ];
  for (const match of html.matchAll(regex)) {
    const href = match[1];
    if (!href) continue;
    try {
      const urlParsed = new URL(href);
      const caminho = urlParsed.pathname.replace(/^\/+/, "");
      if (!caminho || caminho.includes("?")) continue;
      const segmentoPrimeiro = caminho.split("/")[0].toLowerCase();
      if (ignorados.some((ig) => segmentoPrimeiro === ig || segmentoPrimeiro.startsWith(ig))) continue;
      if (extensoesBloqueadas.some((ext) => caminho.toLowerCase().endsWith(ext))) continue;
      if (caminho.split("/").length < 2) continue;
      primeiro = caminho;
      break;
    } catch {
      continue;
    }
  }

  if (!primeiro) {
    return null;
  }

  return {
    slug: primeiro,
    titulo: termo,
  };
}
