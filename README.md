# Paris Group Copilot

Copiloto de venture studio para discovery e execução de MVPs com IA.

**Hipótese de valor:** se o app oferecer o que já existe de MVPs anteriores, os desenvolvedores do studio reduzem as horas técnicas de cada MVP em 30% (de ~200 para ~140 horas). Detalhes em [docs/enquadramento.md](docs/enquadramento.md).

## Documentação do produto

- [Enquadramento do problema e hipótese de valor](docs/enquadramento.md)
- [Arquitetura e justificativa da stack](docs/arquitetura.md)
- [Atualização da sprint para investidores (dez/2026)](docs/sprints/2026-12-atualizacao-investidores.md)

## O que já existe

| Parte | Onde | Endereço local |
|---|---|---|
| Telas (Next.js + TypeScript) | `src/app/` | http://localhost:3000 |
| Visão geral do produto (links para todas as páginas) | `src/app/projeto/` | http://localhost:3000/projeto |
| Hipótese de valor e como medir | `src/app/hipotese/` | http://localhost:3000/hipotese |
| Projetos: cadastro + listagem | `src/app/projetos/` | http://localhost:3000/projetos |
| Catálogo de MVPs: cadastro, busca e filtros | `src/app/catalogo/` | http://localhost:3000/catalogo |
| Decisões Técnicas: status e última mudança | `src/app/decisoes/` | http://localhost:3000/decisoes |
| API (FastAPI + Python) | `api/` | http://localhost:8000/docs |
| Banco de dados (PostgreSQL) | `docker-compose.yml` | porta 5432 |
| Tarefas (TaskNotes `tn`) | `docs/TaskNotes/Tasks/` | `tn list` |

## Como rodar

Pré-requisitos: Node.js 22+, Docker e (opcional) o `tn` da Paris (`brew install parisgroup-ai/tap/tn`).

```bash
docker compose up -d --build   # banco (5432) + API (8000)
npm install
npm run dev                    # telas (3000)
```

Verificações antes de abrir um PR:

```bash
npx tsc --noEmit               # typecheck
npx eslint src                 # lint
```

## Como contribuir

Este repositório segue o fluxo da Paris Group: **nada direto na `main`** (modo `pr` em `.pgdk/workflow.json`).

1. Registre a tarefa no `tn` (`tn new "..."`, `tn start <ID>`).
2. Crie uma branch: `feat/...`, `fix/...` ou `chore/...`.
3. Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/): `feat(escopo): descrição`.
4. Abra o PR com `gh pr create` — o modelo em `.github/pull_request_template.md` é preenchido automaticamente.
5. Feche a tarefa (`tn done <ID>`) e registre o handoff na descrição do PR.
