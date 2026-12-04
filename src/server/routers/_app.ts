import "server-only";
import { router } from "@/server/trpc";
import { projetosRouter } from "./projetos";

// Router raiz: junta todos os routers do Copilot. O TIPO dele (AppRouter) é o contrato
// que as telas usam: se um procedimento mudar aqui, o typecheck aponta a tela que quebrou.
export const appRouter = router({
  projetos: projetosRouter,
});

export type AppRouter = typeof appRouter;
