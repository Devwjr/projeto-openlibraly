import fastify from "fastify";
import {
  extrairInfoPdfDoLivro,
  buscarLivroPorTitulo,
} from "./application/services/baixelivros.service";

const app = fastify({ logger: true });

app.addHook("onResponse", async (_request, reply) => {
  reply.header("Access-Control-Allow-Origin", "*");
  reply.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  reply.header(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );
});

app.get("/api/baixelivros/pdf", async (request, reply) => {
    const { slug } = request.query as { slug?: string };

    if (!slug) {
      return reply.status(400).send({
        error: "slug_obrigatorio",
        message: "Informe o parâmetro query 'slug'.",
      });
    }

    try {
      const info = await extrairInfoPdfDoLivro(slug);

      if (!info) {
        return reply.status(404).send({
          error: "livro_nao_encontrado",
          message: `Não foi possível extrair o PDF do livro "${slug}" no BaixeLivros.`,
        });
      }

      return reply.send(info);
    } catch (error) {
      app.log.error(error);
      return reply.status(502).send({
        error: "erro_baixelivros",
        message: "Falha ao consultar o BaixeLivros.",
      });
    }
  }
);

app.get("/api/baixelivros/busca", async (request, reply) => {
  const { q } = request.query as { q?: string };

  if (!q) {
    return reply.status(400).send({
      error: "q_obrigatorio",
      message: "Informe o parâmetro query 'q'.",
    });
  }

  try {
    const livro = await buscarLivroPorTitulo(q);

    if (!livro) {
      return reply.status(404).send({
        error: "livro_nao_encontrado",
        message: `Não foi encontrar "${q}" no BaixeLivros.`,
      });
    }

    return reply.send(livro);
  } catch (error) {
    app.log.error(error);
    return reply.status(502).send({
      error: "erro_baixelivros",
      message: "Falha ao buscar no BaixeLivros.",
    });
  }
});

app.get("/health", async () => ({ status: "ok" }));

const PORT = Number(process.env.PORT) || 3002;

app.listen({ port: PORT, host: "0.0.0.0" }, (err, address) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  app.log.info(`Server listening at ${address}`);
});
