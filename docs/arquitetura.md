# Arquitetura — Paris Group Copilot

Este documento justifica cada componente da stack do Paris Group Copilot com base em três critérios de um venture studio que cria vários MVPs para clientes diferentes:

- **(a) Velocidade** de criação de MVPs
- **(b) Reutilização** entre produtos do studio
- **(c) Manutenção** simples

Toda escolha aqui deve servir à hipótese de valor do produto (ver [enquadramento.md](enquadramento.md)): reduzir as horas técnicas de cada MVP de ~200 para ~140, aproveitando o que já existe e focando no que é particular de cada cliente.

## Visão geral (monorepo)

```
paris-group-copilot/
├── src/                 → telas (Next.js + TypeScript)
├── api/                 → backend (FastAPI + Python)
├── docker-compose.yml   → sobe PostgreSQL + API com um comando
└── docs/                → enquadramento e arquitetura
```

Telas, backend e documentação vivem no mesmo repositório: quem abre o projeto encontra tudo num lugar só.

## Next.js (e não Remix) — telas

É o framework de telas mais usado do mercado e já tem uma grande base de exemplos e componentes prontos, além de ser o padrão do chassi do studio (`pg-starter`). Isso permite **reaproveitar** o que já foi construído em MVPs anteriores e focar só no que é novo e particular de cada cliente (**velocidade**). Por ser o mais usado, também é mais fácil contratar quem conheça e as ferramentas de IA o dominam melhor (**manutenção**).

## FastAPI (e não Express) — backend

O FastAPI gera e mantém a documentação da API (`/docs`, contrato OpenAPI) automaticamente, sempre igual ao código. Isso elimina o retrabalho de atualizar documentação à mão e permite que qualquer desenvolvedor ou agente de IA que mude de MVP entenda a API na hora (**reutilização** e **manutenção**). Além disso, Python é a linguagem mais usada no mundo da IA, o que deixa o Copilot — e os próximos MVPs com IA do studio — mais perto das melhores ferramentas, com mais **velocidade** e **qualidade**.

Endpoints atuais (entidades do produto):

| Método | Rota | O que faz |
|---|---|---|
| POST | `/projetos` | Cria um projeto (MVP de um cliente) |
| GET | `/projetos` | Lista os projetos |
| GET | `/projetos/{id}` | Detalha um projeto |
| POST | `/projetos/{id}/hipoteses` | Registra uma hipótese de valor (se / então / porque / métrica) |
| GET | `/projetos/{id}/hipoteses` | Lista as hipóteses de um projeto |

## PostgreSQL (e não SQLite) — banco de dados

O studio desenvolve diversos MVPs ao mesmo tempo, e cada um precisa aguentar muitos usuários simultâneos quando vai ao ar com o cliente. O SQLite limitaria isso e obrigaria a trocar de banco quando o MVP crescesse, gerando retrabalho e atrasando a entrega. Com o PostgreSQL desde o início, todo MVP já nasce com o mesmo banco robusto, o que mantém a **velocidade** e o mesmo padrão em todos os produtos (**reutilização**).

## Docker Compose — ambiente local

O `docker-compose.yml` sobe o banco e a API com um único comando (`docker compose up`), sem configurar nada na máquina. Um desenvolvedor novo, ou que muda de um MVP para outro, começa a trabalhar na hora, sem retrabalho nem tempo gasto com instalação (**velocidade** e **manutenção**). A mesma receita serve de base para os próximos MVPs (**reutilização**).

## Como rodar

```bash
docker compose up -d --build   # banco (5432) + API (8000)
npm install && npm run dev     # telas (3000)
```

- Telas: http://localhost:3000 (`/projeto`, `/hipotese`)
- Contrato da API: http://localhost:8000/docs
