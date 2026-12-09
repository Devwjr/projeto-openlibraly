
import { api } from "./api";

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
}

export async function pegarLivros(): Promise<Livros[]> {
  const response = await api.get("/livros");

  return response.data;
}