import "server-only";
import { initTRPC } from "@trpc/server";

// Base do tRPC: cria o "router" (conjunto de procedimentos) e os procedimentos públicos.
// Quando o login chegar (FEAT-003), aqui nasce o procedimento protegido para tech leads.
const t = initTRPC.create();

export const router = t.router;
export const publicProcedure = t.procedure;
