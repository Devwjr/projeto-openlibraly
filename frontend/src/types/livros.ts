export interface Livro {
  id: string;
  titulo: string;
  autores: string[];
  anoPublicacao?: number;
  idCapa?: number;
  edicaoContagem?: number;
  urlPdf?: string;
  baixelivrosSlug?: string;
}

export interface ResultadoBuscaLivro {
  livros: Livro[];
  total: number;
  pagina: number;
}
