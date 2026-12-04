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
cp .env.local.example .env.local   # 1ª vez: preencha DATABASE_URL (veja o docker-compose.yml)
docker compose up -d --build       # banco (5432) + API (8000)
npm install
npm run dev                        # telas (3000)
```

### Variáveis de ambiente

| Arquivo | Para quê | Vai para o Git? |
|---|---|---|
| `.env.local.example` | Molde de desenvolvimento | Sim (sem segredos) |
| `.env.local` | Valores reais da sua máquina | **Não** (`.gitignore`) |
| `.env.production.example` | Molde de produção: `NEXT_PUBLIC_API_URL`, `DATABASE_URL`, `REDIS_URL` | Sim (sem valores) |

`src/lib/config.ts` valida as variáveis antes do primeiro render: **em produção, o app para** com uma mensagem clara se faltar alguma obrigatória (inclusive `REDIS_URL`, ainda não usado, reservado para o login); em desenvolvimento, usa valores padrão e avisa no terminal.

### Contrato com a API (OpenAPI)

A tela usa tipos **gerados** a partir do `openapi.json` do FastAPI (`src/lib/api/schema.d.ts` — não edite à mão). Depois de mudar a API, com ela rodando:

```bash
npm run gen:api                    # regenera os tipos; o typecheck aponta o que quebrou na tela
```

### Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/app/` | Rotas (App Router do Next.js 16) |
| `src/components/` | Componentes reutilizáveis (`ProjectCard`, `ProjectList`) e `layouts/AppLayout` (cabeçalho + menu, aplicado a todas as páginas) |
| `src/lib/` | Cliente tipado da API (`api/`), configuração (`config.ts`) e utilitários |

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
