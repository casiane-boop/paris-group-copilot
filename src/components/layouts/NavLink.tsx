"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavLinkProps {
  href: string;
  rotulo: string;
  // Outros endereços que contam como "esta página" (ex.: /projeto também é a visão geral).
  tambemAtivoEm?: readonly string[];
}

// Decisão da Casiane (Módulo 3): destacar no menu a página atual.
export function NavLink({ href, rotulo, tambemAtivoEm = [] }: NavLinkProps) {
  const caminho = usePathname();
  // Subpáginas também contam: /projects/3 destaca "Projetos".
  const ativo =
    caminho === href || tambemAtivoEm.includes(caminho) || (href !== "/" && caminho.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      aria-current={ativo ? "page" : undefined}
      className={
        ativo
          ? "whitespace-nowrap border-b-2 border-zinc-900 pb-1 font-semibold dark:border-zinc-100"
          : "whitespace-nowrap border-b-2 border-transparent pb-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
      }
    >
      {rotulo}
    </Link>
  );
}
