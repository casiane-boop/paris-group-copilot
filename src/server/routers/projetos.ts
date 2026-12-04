import "server-only";
import { TRPCError } from "@trpc/server";
import createClient from "openapi-fetch";
import { z } from "zod";
import type { components, paths } from "@/lib/api/schema";
import { config } from "@/server/config";
import { publicProcedure, router } from "@/server/trpc";

// Ponte tRPC (decisão da Casiane, Módulo 3): as telas falam com este router por tRPC;
// o router busca os dados na API Python (FastAPI). A API e o banco continuam iguais.
// O endereço da API é lido aqui no servidor, pela configuração validada.
const fastapi = createClient<paths>({ baseUrl: config.apiUrl });

type StatusProjetoApi = components["schemas"]["ProjetoSaida"]["status"];
const STATUS_PROJETO = ["Descoberta", "MVP", "Em teste", "Concluído"] as const satisfies readonly StatusProjetoApi[];

const entradaProjeto = z.object({
  nome: z.string().trim().min(1, "Preencha o nome do projeto.").max(120),
  responsavel: z.string().trim().min(1, "Preencha o responsável.").max(120),
  status: z.enum(STATUS_PROJETO),
});

function falhaNaApi(): never {
  throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "A API de projetos não respondeu como esperado." });
}

export const projetosRouter = router({
  listar: publicProcedure.query(async () => {
    const { data } = await fastapi.GET("/projetos");
    return data ?? falhaNaApi();
  }),

  porId: publicProcedure.input(z.object({ id: z.number().int().positive() })).query(async ({ input }) => {
    const { data, response } = await fastapi.GET("/projetos/{projeto_id}", {
      params: { path: { projeto_id: input.id } },
    });
    if (response.status === 404) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Projeto não encontrado" });
    }
    return data ?? falhaNaApi();
  }),

  criar: publicProcedure.input(entradaProjeto).mutation(async ({ input }) => {
    const { data, response } = await fastapi.POST("/projetos", { body: input });
    if (response.status === 422) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Dados do projeto inválidos." });
    }
    return data ?? falhaNaApi();
  }),
});
