import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { NavLink, type NavLinkProps } from "./NavLink";

// Decisão da Casiane (Módulo 3): todas as páginas no menu, nome do produto à esquerda.
const MENU: readonly NavLinkProps[] = [
  { href: "/", rotulo: "Visão geral", tambemAtivoEm: ["/projeto"] },
  { href: "/hipotese", rotulo: "Hipótese" },
  { href: "/projects", rotulo: "Projetos" },
  { href: "/catalogo", rotulo: "Catálogo de MVPs" },
  { href: "/decisoes", rotulo: "Decisões Técnicas" },
];

export interface AppLayoutProps {
  children: ReactNode;
}

// Moldura comum a todas as páginas: cabeçalho + navegação. Cada página só preenche o miolo.
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="font-semibold">
            Paris Group Copilot
          </Link>
          <nav aria-label="Menu principal" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <ul className="flex gap-5 text-sm">
              {MENU.map((item) => (
                <li key={item.href}>
                  {/* O destaque depende do endereço atual, que só existe no navegador: enquanto isso,
                      o link aparece sem destaque (Suspense), e o resto da página não espera. */}
                  <Suspense
                    fallback={
                      <Link href={item.href} className="whitespace-nowrap border-b-2 border-transparent pb-1 text-zinc-500">
                        {item.rotulo}
                      </Link>
                    }
                  >
                    <NavLink {...item} />
                  </Suspense>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  );
}
