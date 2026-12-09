import type { LivroPdfInfo, LivroBusca } from "../types/baixelivros";

const URL_BASE =
  import.meta.env.VITE_API_BAIXELIVROS_URL ?? "http://localhost:3001";

export async function resolverUrlPdfBaixeLivros(
  slug: string
): Promise<LivroPdfInfo | null> {
  try {
    const resposta = await fetch(
      `${URL_BASE}/api/baixelivros/pdf?slug=${encodeURIComponent(slug)}`
    );

    if (!resposta.ok) {
      return null;
    }

    return (await resposta.json()) as LivroPdfInfo;
  } catch {
    return null;
  }
}

export async function buscarLivroPorTitulo(
  termo: string
): Promise<LivroBusca | null> {
  try {
    const resposta = await fetch(
      `${URL_BASE}/api/baixelivros/busca?q=${encodeURIComponent(termo)}`
    );

    if (!resposta.ok) {
      return null;
    }

    return (await resposta.json()) as LivroBusca;
  } catch {
    return null;
  }
}
