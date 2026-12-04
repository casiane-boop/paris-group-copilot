import Link from "next/link";

// Layout da seção de projetos: vale para a lista (/projects) e o detalhe (/projects/[id]).
// O cabeçalho e o menu principal vêm do AppLayout (layout raiz); aqui fica só a moldura da seção,
// escrita uma vez e compartilhada pelas duas páginas.
export default function ProjectsLayout({ children }: LayoutProps<"/projects">) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <nav aria-label="Seção de projetos" className="mb-6 text-sm text-zinc-500">
        <Link href="/projects" className="hover:text-zinc-900 dark:hover:text-zinc-100">
          Projetos
        </Link>
      </nav>
      {children}
    </main>
  );
}
