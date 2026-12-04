import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { inferRouterOutputs } from "@trpc/server";
// "import type": só o TIPO do router vem para o navegador, nunca o código do servidor.
import type { AppRouter } from "@/server/routers/_app";

// Cliente tRPC das telas. Endereço relativo (same-origin): fala com o próprio Next.js.
export const trpc = createTRPCClient<AppRouter>({
  links: [httpBatchLink({ url: "/api/trpc" })],
});

// Tipos derivados do router: o contrato vem do servidor, sem cópia manual.
type Saidas = inferRouterOutputs<AppRouter>;
export type Projeto = Saidas["projetos"]["listar"][number];
export type StatusProjeto = Projeto["status"];
