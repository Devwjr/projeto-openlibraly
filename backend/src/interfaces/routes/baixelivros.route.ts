import { FastifyInstance } from "fastify";
import { extrairInfoPdfDoLivro } from "../../application/services/baixelivros.service";

export default async function baixelivrosRoutes(app: FastifyInstance) {
  app.get(
    "/api/baixelivros/:slug/pdf",
    async (request, reply) => {
      const { slug } = request.params as { slug: string };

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
}
