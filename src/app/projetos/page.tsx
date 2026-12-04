"use client";

import { useEffect, useState, type FormEvent } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const STATUS_OPCOES = ["Descoberta", "MVP", "Em teste", "Concluído"] as const;
type Status = (typeof STATUS_OPCOES)[number];

type Projeto = {
  id: number;
  nome: string;
  responsavel: string;
  status: Status;
  criado_em: string;
};

const formatarData = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });

// Revisão da Casiane (CHORE-001): o nome precisa ter pelo menos uma letra ou número.
const temLetraOuNumero = (texto: string) => /[\p{L}\p{N}]/u.test(texto);

export default function ProjetosPage() {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [nome, setNome] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [status, setStatus] = useState<Status | "">("");
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  async function buscarProjetos(): Promise<Projeto[]> {
    const resposta = await fetch(`${API_URL}/projetos`);
    if (!resposta.ok) throw new Error();
    return resposta.json();
  }

  async function carregar() {
    try {
      setProjetos(await buscarProjetos());
    } catch {
      setErro("Não foi possível carregar os projetos. A API está ligada?");
    }
  }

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
      const resposta = await fetch(`${API_URL}/projetos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: nome.trim(), responsavel: responsavel.trim(), status }),
      });
      if (!resposta.ok) throw new Error();
      setNome("");
      setResponsavel("");
      setStatus("");
      await carregar();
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
          <select className={campo} value={status} onChange={(e) => setStatus(e.target.value as Status)} required>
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

        <p className="text-sm text-zinc-500">
          Data e hora de criação: preenchidas automaticamente ao salvar
        </p>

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
        {projetos.length === 0 ? (
          <p className="mt-3 text-sm text-zinc-500">Nenhum projeto cadastrado ainda.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
                <tr>
                  <th className="py-2 pr-4 font-medium">Nome do projeto</th>
                  <th className="py-2 pr-4 font-medium">Responsável</th>
                  <th className="py-2 pr-4 font-medium">Criado em</th>
                  <th className="py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {projetos.map((projeto) => (
                  <tr key={projeto.id} className="border-b border-zinc-100 dark:border-zinc-900">
                    <td className="py-2 pr-4">{projeto.nome}</td>
                    <td className="py-2 pr-4">{projeto.responsavel}</td>
                    <td className="py-2 pr-4">{formatarData(projeto.criado_em)}</td>
                    <td className="py-2">{projeto.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
