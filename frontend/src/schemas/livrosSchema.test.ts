import { describe, it, expect } from "vitest";
import { LivroSchema } from "./livrosSchema";

describe("LivroSchema", () => {
  it("aceita um livro válido", () => {
    const result = LivroSchema.safeParse({
      id: "/works/OL123W",
      titulo: "Clean Code",
      autores: ["Robert C. Martin"],
      anoPublicacao: 2008,
    });

    expect(result.success).toBe(true);
  });

  it("rejeita um título inválido", () => {
    const result = LivroSchema.safeParse({
      id: "/works/OL123W",
      titulo: "",
      autores: [],
    });

    expect(result.success).toBe(false);
  });

  it("rejeita dados malformados", () => {
    const result = LivroSchema.safeParse({
      id: 123,
      titulo: null,
      autores: "Autor",
    });

    expect(result.success).toBe(false);
  });
});
