---
uid: feat-005
status: done
priority: normal
scheduled: 2026-12-04
completed: 2026-12-04
pomodoros: 0
createdBy: casiane-boop
firstStartedAt: 2026-12-04T13:03:52.522211Z
filesTouched:
- .env.production.example
- README.md
- docs/TaskNotes/Tasks/FEAT-005-estrutura-base-do-m-dulo-3-contrato-openapi-componentes-layout-e-configura-o.md
- next.config.ts
- package-lock.json
- package.json
- src/app/api/trpc/[trpc]/route.ts
- src/app/layout.tsx
- src/app/projects/[id]/page.tsx
- src/app/projects/layout.tsx
- src/app/projects/page.tsx
- src/app/projeto/page.tsx
- src/components/ProjectCard.tsx
- src/components/ProjectDetail.tsx
- src/components/ProjectList.tsx
- src/components/layouts/AppLayout.tsx
- src/components/layouts/NavLink.tsx
- src/lib/api/client.ts
- src/lib/api/trpc.ts
- src/server/config.ts
- src/server/routers/_app.ts
- src/server/routers/projetos.ts
- src/server/trpc.ts
commits:
- 2a7a432
- 4eddf31
tags:
- task
- feat
ai:
  parallelParts: 0
  needsReview: true
  uncertainty: med
  hintsInferred: true
---

# Estrutura base do Módulo 3: contrato OpenAPI, componentes, layout e configuração

Responsável: Casiane

Lição 3 do Módulo 3 adaptada ao Copilot real (o comando `pageshell init` do enunciado não existe; o Cleiton ajustou a lição para App Router, `pg-devkit` e tRPC em 04/12).

## Subtasks

- [x] Página inicial com a visão geral e molde .env.local.example
- [x] Contrato gerado do openapi.json + cliente tipado
- [x] ProjectCard e ProjectList com props tipadas; /projetos com cartões
- [x] AppLayout com menu em todas as páginas e destaque da página atual
- [x] .env.production.example e validação de configuração (src/lib/config.ts)
- [x] README com variáveis, contrato e estrutura
- [x] Ponte tRPC (decisão A): telas derivam os tipos do AppRouter; router busca na API Python
- [x] /projetos → /projects (redirecionamento) + detalhe /projects/[id] com layout da seção
- [x] Configuração movida para src/server/config.ts com server-only; build de produção testado
- [x] Validar as etapas no curso após o ajuste do Cleiton (Guiado 100, Semi-guiado 100, Desafio 100)
