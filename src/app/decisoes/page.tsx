"use client";

import { useEffect, useState, type FormEvent } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// Pedido da Casiane (DOC-003): toda decisão começa em "Não iniciada" e pode ir e voltar entre os status.
const STATUS_OPCOES = ["Não iniciada", "Pendente", "Decidida", "Revisada"] as const;
type Status = (typeof STATUS_OPCOES)[number];

type Decisao = {
  id: number;
  titulo: string;
  responsavel: string;
  status: Status;
  criado_em: string;
  atualizado_em: string;
};

const formatarData = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });

const temLetraOuNumero = (texto: string) => /[\p{L}\p{N}]/u.test(texto);

async function buscarDecisoes(): Promise<Decisao[]> {
  const resposta = await fetch(`${API_URL}/decisoes`);
  if (!resposta.ok) throw new Error();
  return resposta.json();
}

export default function DecisoesPage() {
  const [decisoes, setDecisoes] = useState<Decisao[]>([]);
  const [titulo, setTitulo] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [mudandoId, setMudandoId] = useState<number | null>(null);

  useEffect(() => {
    let ativo = true;
    buscarDecisoes()
      .then((lista) => {
        if (ativo) setDecisoes(lista);
      })
      .catch(() => {
        if (ativo) setErro("Não foi possível carregar as decisões. A API está ligada?");
      });
    return () => {
      ativo = false;
    };
  }, []);

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    if (!titulo.trim() || !responsavel.trim()) {
      setErro("Preencha todos os campos.");
      return;
    }
    if (!temLetraOuNumero(titulo)) {
      setErro("O título da decisão precisa ter pelo menos uma letra ou número.");
      return;
    }
    setSalvando(true);
    try {
      const resposta = await fetch(`${API_URL}/decisoes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo: titulo.trim(), responsavel: responsavel.trim() }),
      });
      if (!resposta.ok) throw new Error();
      setTitulo("");
      setResponsavel("");
      setDecisoes(await buscarDecisoes());
    } catch {
      setErro("Não foi possível salvar a decisão.");
    } finally {
      setSalvando(false);
    }
  }

  async function mudarStatus(id: number, status: Status) {
    setErro(null);
    setMudandoId(id);
    try {
      const resposta = await fetch(`${API_URL}/decisoes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!resposta.ok) throw new Error();
      const atualizada: Decisao = await resposta.json();
      // Revisão da Casiane (CHORE-004): a decisão ajustada sobe para o topo da lista.
      setDecisoes((lista) => [atualizada, ...lista.filter((d) => d.id !== id)]);
    } catch {
      setErro("Não foi possível mudar o status.");
    } finally {
      setMudandoId(null);
    }
  }

  const campo =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900";

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Decisões Técnicas</h1>
      <p className="mt-1 text-sm text-zinc-500">
        Registre as decisões do projeto e acompanhe cada uma até ser revisada.
      </p>

      <form
        onSubmit={salvar}
        className="mt-8 grid gap-4 rounded-lg border border-zinc-200 p-5 sm:grid-cols-2 dark:border-zinc-800"
      >
        <h2 className="font-medium sm:col-span-2">Nova decisão</h2>

        <label className="grid gap-1 text-sm">
          Título
          <input className={campo} value={titulo} onChange={(e) => setTitulo(e.target.value)} required maxLength={200} />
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

        <p className="text-sm text-zinc-500 sm:col-span-2">
          Toda decisão começa como “Não iniciada”. O status muda na listagem, e a data da última mudança é registrada
          automaticamente.
        </p>

        {erro && <p className="text-sm text-red-600 sm:col-span-2">{erro}</p>}

        <button
          type="submit"
          disabled={salvando}
          className="justify-self-start rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {salvando ? "Salvando…" : "Salvar decisão"}
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-medium">Todas as decisões ({decisoes.length})</h2>
        {decisoes.length === 0 ? (
          <p className="mt-3 text-sm text-zinc-500">Nenhuma decisão registrada ainda.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
                <tr>
                  <th className="py-2 pr-4 font-medium">Título</th>
                  <th className="py-2 pr-4 font-medium">Responsável</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 font-medium">Última mudança</th>
                </tr>
              </thead>
              <tbody>
                {decisoes.map((decisao) => (
                  <tr key={decisao.id} className="border-b border-zinc-100 align-top dark:border-zinc-900">
                    <td className="py-2 pr-4 font-medium">{decisao.titulo}</td>
                    <td className="py-2 pr-4">{decisao.responsavel}</td>
                    <td className="py-2 pr-4">
                      <select
                        aria-label={`Status de ${decisao.titulo}`}
                        className={campo}
                        value={decisao.status}
                        disabled={mudandoId === decisao.id}
                        onChange={(e) => mudarStatus(decisao.id, e.target.value as Status)}
                      >
                        {STATUS_OPCOES.map((opcao) => (
                          <option key={opcao} value={opcao}>
                            {opcao}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 whitespace-nowrap">{formatarData(decisao.atualizado_em)}</td>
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
