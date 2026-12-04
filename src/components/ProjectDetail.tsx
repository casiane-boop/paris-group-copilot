"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { trpc, type Projeto } from "@/lib/api/trpc";

type Estado =
  | { tipo: "carregando" }
  | { tipo: "encontrado"; projeto: Projeto }
  | { tipo: "nao-encontrado" }
  | { tipo: "erro" };

// Decisão da Casiane (Módulo 3): detalhe com os mesmos 4 dados do cartão e link de volta.
// Projeto inexistente → "Projeto não encontrado". Histórico e edição entram após o login (FEAT-003).
export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const [estado, setEstado] = useState<Estado>({ tipo: "carregando" });

  useEffect(() => {
    const numero = Number(id);
    let ativo = true;
    const busca: Promise<Estado> =
      Number.isInteger(numero) && numero > 0
        ? trpc.projetos.porId
            .query({ id: numero })
            .then((projeto): Estado => ({ tipo: "encontrado", projeto }))
            .catch((erro: unknown): Estado =>
              erro instanceof Error && erro.message === "Projeto não encontrado"
                ? { tipo: "nao-encontrado" }
                : { tipo: "erro" },
            )
        : Promise.resolve({ tipo: "nao-encontrado" });
    busca.then((novo) => {
      if (ativo) setEstado(novo);
    });
    return () => {
      ativo = false;
    };
  }, [id]);

  return (
    <>
      {estado.tipo === "carregando" && <p className="text-sm text-zinc-500">Carregando…</p>}
      {estado.tipo === "encontrado" && (
        <>
          <h1 className="mb-4 text-2xl font-semibold">{estado.projeto.nome}</h1>
          <ProjectCard
            nome={estado.projeto.nome}
            responsavel={estado.projeto.responsavel}
            status={estado.projeto.status}
            criadoEm={estado.projeto.criado_em}
          />
        </>
      )}
      {estado.tipo === "nao-encontrado" && <h1 className="text-2xl font-semibold">Projeto não encontrado</h1>}
      {estado.tipo === "erro" && (
        <p className="text-sm text-red-600">Não foi possível carregar o projeto. A API está ligada?</p>
      )}
      <Link href="/projects" className="mt-6 inline-block text-sm underline">
        ← Voltar para projetos
      </Link>
    </>
  );
}
