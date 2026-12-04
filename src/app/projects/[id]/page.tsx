import { Suspense } from "react";
import { ProjectDetail } from "@/components/ProjectDetail";

// Detalhe de um projeto (/projects/3). O número vem do endereço, lido no navegador:
// o Suspense deixa o layout da seção aparecer na hora, e o detalhe entra em seguida.
export default function ProjetoDetalhePage() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">Carregando…</p>}>
      <ProjectDetail />
    </Suspense>
  );
}
