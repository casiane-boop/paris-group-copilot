import Link from "next/link";

const PAGINAS = [
  { href: "/hipotese", titulo: "Hipótese de Valor", descricao: "A aposta do produto e como vamos medir." },
  { href: "/projetos", titulo: "Projetos", descricao: "Cadastro dos projetos em andamento." },
  { href: "/catalogo", titulo: "Catálogo de MVPs", descricao: "MVPs já existentes, com busca e filtros, para reaproveitar." },
  { href: "/decisoes", titulo: "Decisões Técnicas", descricao: "Cada decisão do projeto acompanhada até ser revisada." },
];

export default function ProjetoPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Paris Group Copilot</h1>
      <p className="mt-2 text-sm leading-6">
        Reúne num só lugar todos os MVPs que a empresa já construiu, para que cada produto novo aproveite o que já
        existe em vez de começar do zero.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {PAGINAS.map((pagina) => (
          <li key={pagina.href}>
            <Link
              href={pagina.href}
              className="block rounded-lg border border-zinc-200 p-4 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            >
              <span className="font-medium">{pagina.titulo}</span>
              <span className="mt-1 block text-sm text-zinc-500">{pagina.descricao}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
