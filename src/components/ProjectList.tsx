import type { Projeto } from "@/lib/api/client";
import { ProjectCard } from "./ProjectCard";

export interface ProjectListProps {
  projetos: Projeto[];
}

export function ProjectList({ projetos }: ProjectListProps) {
  if (projetos.length === 0) {
    return <p className="text-sm text-zinc-500">Nenhum projeto cadastrado ainda.</p>;
  }
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {projetos.map((projeto) => (
        <li key={projeto.id}>
          <ProjectCard
            nome={projeto.nome}
            responsavel={projeto.responsavel}
            status={projeto.status}
            criadoEm={projeto.criado_em}
          />
        </li>
      ))}
    </ul>
  );
}
