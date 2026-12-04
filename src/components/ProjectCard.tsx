import { formatarData } from "@/lib/formatarData";
import type { StatusProjeto } from "@/lib/api/client";

// Campos escolhidos pela Casiane: nome, responsável, status e data de criação.
export interface ProjectCardProps {
  nome: string;
  responsavel: string;
  status: StatusProjeto;
  criadoEm: string;
}

export function ProjectCard({ nome, responsavel, status, criadoEm }: ProjectCardProps) {
  return (
    <article className="grid gap-2 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium">{nome}</h3>
        <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">{status}</span>
      </div>
      <p className="text-sm text-zinc-500">Responsável: {responsavel}</p>
      <p className="text-xs text-zinc-500">Criado em {formatarData(criadoEm)}</p>
    </article>
  );
}
