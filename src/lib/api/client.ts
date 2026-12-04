// Cliente da API tipado pelo contrato OpenAPI do FastAPI.
// Os tipos em ./schema.d.ts são GERADOS — não edite à mão. Para atualizar depois
// de mudar a API: `npm run gen:api` (com a API rodando em localhost:8000).
import createClient from "openapi-fetch";
import type { components, paths } from "./schema";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const api = createClient<paths>({ baseUrl: API_URL });

// Atalhos para os formatos que a API devolve, direto do contrato.
export type Projeto = components["schemas"]["ProjetoSaida"];
export type StatusProjeto = Projeto["status"];
