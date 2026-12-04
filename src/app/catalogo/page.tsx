"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const STATUS_OPCOES = [
  "Em uso",
  "Pausado",
  "Descontinuado",
  "Precisa de ajustes",
  "Pronto para reaproveitar",
] as const;
type Status = (typeof STATUS_OPCOES)[number];

const STACK_OPCOES = [
  "Next.js + tRPC (chassi Full-TS)",
  "Next.js + FastAPI (Python)",
  "Remix",
  "React Native / Expo",
  "Outra",
] as const;
type Stack = (typeof STACK_OPCOES)[number];

type Mvp = {
  id: number;
  nome: string;
  o_que_resolve: string;
  link_codigo: string;
  responsavel: string;
  status: Status;
  stack: Stack;
  criado_em: string;
};

// Pedido da Casiane (DOC-002): o nome precisa ter pelo menos uma letra ou número.
const temLetraOuNumero = (texto: string) => /[\p{L}\p{N}]/u.test(texto);

// Pedido da Casiane (DOC-002): onde o código está salvo precisa ser um link.
const ehLink = (texto: string) => {
  try {
    const url = new URL(texto);
    return (url.protocol === "http:" || url.protocol === "https:") && url.hostname.includes(".");
  } catch {
    return false;
  }
};

// Revisão da Casiane (CHORE-002): mostrar data e hora de cadastro, como na /projetos.
const formatarData = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });

// Busca sem diferenciar maiúsculas nem acentos ("reuniao" encontra "Reunião").
const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

async function buscarMvps(): Promise<Mvp[]> {
  const resposta = await fetch(`${API_URL}/mvps`);
  if (!resposta.ok) throw new Error();
  return resposta.json();
}

export default function CatalogoPage() {
  const [mvps, setMvps] = useState<Mvp[]>([]);
  const [nome, setNome] = useState("");
  const [oQueResolve, setOQueResolve] = useState("");
  const [linkCodigo, setLinkCodigo] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [status, setStatus] = useState<Status | "">("");
  const [stack, setStack] = useState<Stack | "">("");
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  const [filtroStatus, setFiltroStatus] = useState<Status | "">("");
  const [filtroStack, setFiltroStack] = useState<Stack | "">("");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    let ativo = true;
    buscarMvps()
      .then((lista) => {
        if (ativo) setMvps(lista);
      })
      .catch(() => {
        if (ativo) setErro("Não foi possível carregar o catálogo. A API está ligada?");
      });
    return () => {
      ativo = false;
    };
  }, []);

  const mvpsVisiveis = useMemo(() => {
    const palavras = normalizar(busca).split(/\s+/).filter(Boolean);
    return mvps.filter((mvp) => {
      if (filtroStatus && mvp.status !== filtroStatus) return false;
      if (filtroStack && mvp.stack !== filtroStack) return false;
      const texto = normalizar(`${mvp.nome} ${mvp.o_que_resolve}`);
      // Revisão da Casiane (CHORE-002): basta ter QUALQUER uma das palavras buscadas.
      if (palavras.length === 0) return true;
      return palavras.some((palavra) => texto.includes(palavra));
    });
  }, [mvps, filtroStatus, filtroStack, busca]);

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    if (
      !nome.trim() ||
      !oQueResolve.trim() ||
      !linkCodigo.trim() ||
      !responsavel.trim() ||
      !status ||
      !stack
    ) {
      setErro("Preencha todos os campos.");
      return;
    }
    if (!temLetraOuNumero(nome)) {
      setErro("O nome do MVP precisa ter pelo menos uma letra ou número.");
      return;
    }
    if (!ehLink(linkCodigo.trim())) {
      setErro("Onde o código está salvo precisa ser um link começando com http:// ou https://.");
      return;
    }
    setSalvando(true);
    try {
      const resposta = await fetch(`${API_URL}/mvps`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          o_que_resolve: oQueResolve.trim(),
          link_codigo: linkCodigo.trim(),
          responsavel: responsavel.trim(),
          status,
          stack,
        }),
      });
      if (!resposta.ok) throw new Error();
      setNome("");
      setOQueResolve("");
      setLinkCodigo("");
      setResponsavel("");
      setStatus("");
      setStack("");
      setMvps(await buscarMvps());
    } catch {
      setErro("Não foi possível salvar o MVP.");
    } finally {
      setSalvando(false);
    }
  }

  const campo =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Catálogo de MVPs</h1>
      <p className="mt-1 text-sm text-zinc-500">
        MVPs já existentes na empresa, para reaproveitar em vez de construir do zero.
      </p>

      <form
        onSubmit={salvar}
        className="mt-8 grid gap-4 rounded-lg border border-zinc-200 p-5 sm:grid-cols-2 dark:border-zinc-800"
      >
        <h2 className="font-medium sm:col-span-2">Cadastrar MVP recuperado</h2>

        <label className="grid gap-1 text-sm">
          Nome do MVP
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

        <label className="grid gap-1 text-sm sm:col-span-2">
          O que resolve
          <textarea
            className={campo}
            rows={3}
            value={oQueResolve}
            onChange={(e) => setOQueResolve(e.target.value)}
            required
            maxLength={2000}
          />
        </label>

        <label className="grid gap-1 text-sm sm:col-span-2">
          Onde o código está salvo (link)
          <input
            className={campo}
            type="url"
            placeholder="https://github.com/..."
            value={linkCodigo}
            onChange={(e) => setLinkCodigo(e.target.value)}
            required
            maxLength={500}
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

        <label className="grid gap-1 text-sm">
          Stack usada
          <select className={campo} value={stack} onChange={(e) => setStack(e.target.value as Stack)} required>
            <option value="" disabled>
              Selecione…
            </option>
            {STACK_OPCOES.map((opcao) => (
              <option key={opcao} value={opcao}>
                {opcao}
              </option>
            ))}
          </select>
        </label>

        {erro && <p className="text-sm text-red-600 sm:col-span-2">{erro}</p>}

        <button
          type="submit"
          disabled={salvando}
          className="justify-self-start rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {salvando ? "Salvando…" : "Salvar MVP"}
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-medium">
          MVPs recuperados ({mvpsVisiveis.length} de {mvps.length})
        </h2>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="grid gap-1 text-sm">
            Buscar
            <input
              className={campo}
              type="search"
              placeholder="Nome ou palavra do que resolve"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm">
            Filtrar por status
            <select
              className={campo}
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value as Status | "")}
            >
              <option value="">Todos</option>
              {STATUS_OPCOES.map((opcao) => (
                <option key={opcao} value={opcao}>
                  {opcao}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            Filtrar por stack
            <select
              className={campo}
              value={filtroStack}
              onChange={(e) => setFiltroStack(e.target.value as Stack | "")}
            >
              <option value="">Todas</option>
              {STACK_OPCOES.map((opcao) => (
                <option key={opcao} value={opcao}>
                  {opcao}
                </option>
              ))}
            </select>
          </label>
        </div>

        {mvps.length === 0 ? (
          <p className="mt-4 text-sm text-zinc-500">Nenhum MVP cadastrado ainda.</p>
        ) : mvpsVisiveis.length === 0 ? (
          <p className="mt-4 text-sm text-zinc-500">Nenhum MVP encontrado com essa busca ou filtro.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
                <tr>
                  <th className="py-2 pr-4 font-medium">Nome do MVP</th>
                  <th className="py-2 pr-4 font-medium">O que resolve</th>
                  <th className="py-2 pr-4 font-medium">Stack</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Responsável</th>
                  <th className="py-2 pr-4 font-medium">Cadastrado em</th>
                  <th className="py-2 font-medium">Código</th>
                </tr>
              </thead>
              <tbody>
                {mvpsVisiveis.map((mvp) => (
                  <tr key={mvp.id} className="border-b border-zinc-100 align-top dark:border-zinc-900">
                    <td className="py-2 pr-4 font-medium">{mvp.nome}</td>
                    <td className="py-2 pr-4">{mvp.o_que_resolve}</td>
                    <td className="py-2 pr-4">{mvp.stack}</td>
                    <td className="py-2 pr-4">{mvp.status}</td>
                    <td className="py-2 pr-4">{mvp.responsavel}</td>
                    <td className="py-2 pr-4 whitespace-nowrap">{formatarData(mvp.criado_em)}</td>
                    <td className="py-2">
                      <a
                        href={mvp.link_codigo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline dark:text-blue-400"
                      >
                        Abrir
                      </a>
                    </td>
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
