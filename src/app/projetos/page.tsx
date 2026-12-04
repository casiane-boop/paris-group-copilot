"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ProjectList } from "@/components/ProjectList";
import { api, type Projeto, type StatusProjeto } from "@/lib/api/client";

// As opções vêm do contrato: se a API mudar a lista de status, o typecheck avisa aqui.
const STATUS_OPCOES = ["Descoberta", "MVP", "Em teste", "Concluído"] as const satisfies readonly StatusProjeto[];

// Revisão da Casiane (CHORE-001): o nome precisa ter pelo menos uma letra ou número.
const temLetraOuNumero = (texto: string) => /[\p{L}\p{N}]/u.test(texto);

async function buscarProjetos(): Promise<Projeto[]> {
  const { data, error } = await api.GET("/projetos");
  if (error || !data) throw new Error();
  return data;
}

export default function ProjetosPage() {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [nome, setNome] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [status, setStatus] = useState<StatusProjeto | "">("");
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    let ativo = true;
    buscarProjetos()
      .then((lista) => {
        if (ativo) setProjetos(lista);
      })
      .catch(() => {
        if (ativo) setErro("Não foi possível carregar os projetos. A API está ligada?");
      });
    return () => {
      ativo = false;
    };
  }, []);

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    if (!nome.trim() || !responsavel.trim() || !status) {
      setErro("Preencha todos os campos.");
      return;
    }
    if (!temLetraOuNumero(nome)) {
      setErro("O nome do projeto precisa ter pelo menos uma letra ou número.");
      return;
    }
    setSalvando(true);
    try {
      const { error } = await api.POST("/projetos", {
        body: { nome: nome.trim(), responsavel: responsavel.trim(), status },
      });
      if (error) throw new Error();
      setNome("");
      setResponsavel("");
      setStatus("");
      setProjetos(await buscarProjetos());
    } catch {
      setErro("Não foi possível salvar o projeto.");
    } finally {
      setSalvando(false);
    }
  }

  const campo =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900";

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Projetos</h1>
      <p className="mt-1 text-sm text-zinc-500">Cadastre e acompanhe os projetos do Paris Group Copilot.</p>

      <form onSubmit={salvar} className="mt-8 grid gap-4 rounded-lg border border-zinc-200 p-5 dark:border-zinc-800">
        <h2 className="font-medium">Novo projeto</h2>

        <label className="grid gap-1 text-sm">
          Nome do projeto
          <input className={campo} value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={120} />
        </label>

        <label className="grid gap-1 text-sm">
          Responsável
          <input
            className={campo}
            value={responsavel}
            onChange={(e) => setResponsavel(e.target.value)}
            required
            maxLength={120}
          />
        </label>

        <label className="grid gap-1 text-sm">
          Status
          <select
            className={campo}
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusProjeto)}
            required
          >
            <option value="" disabled>
              Selecione…
            </option>
            {STATUS_OPCOES.map((opcao) => (
              <option key={opcao} value={opcao}>
                {opcao}
              </option>
            ))}
          </select>
        </label>

        <p className="text-sm text-zinc-500">Data e hora de criação: preenchidas automaticamente ao salvar</p>

        {erro && <p className="text-sm text-red-600">{erro}</p>}

        <button
          type="submit"
          disabled={salvando}
          className="justify-self-start rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {salvando ? "Salvando…" : "Salvar projeto"}
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-medium">Todos os projetos ({projetos.length})</h2>
        {/* Decisão da Casiane (Módulo 3): cartões no lugar da tabela. */}
        <div className="mt-3">
          <ProjectList projetos={projetos} />
        </div>
      </section>
    </main>
  );
}
