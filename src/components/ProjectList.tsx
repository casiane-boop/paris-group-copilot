import Link from "next/link";
import type { Projeto } from "@/lib/api/trpc";
import { ProjectCard } from "./ProjectCard";

export interface ProjectListProps {
  projetos: Projeto[];
}

// Decisão da Casiane (Módulo 3): o cartão é clicável e abre o detalhe do projeto.
export function ProjectList({ projetos }: ProjectListProps) {
  if (projetos.length === 0) {
    return <p className="text-sm text-zinc-500">Nenhum projeto cadastrado ainda.</p>;
  }
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {projetos.map((projeto) => (
        <li key={projeto.id}>
          <Link
            href={`/projects/${projeto.id}`}
            className="block rounded-lg transition hover:bg-zinc-50 focus-visible:outline-2 dark:hover:bg-zinc-900"
          >
            <ProjectCard
              nome={projeto.nome}
              responsavel={projeto.responsavel}
              status={projeto.status}
              criadoEm={projeto.criado_em}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
