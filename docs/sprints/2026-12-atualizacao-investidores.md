# Atualização da sprint — Paris Group Copilot

> Atualização assíncrona para investidores e stakeholders (03/12/2026).
>
> - 🎥 Demo (2:47): https://www.loom.com/share/486c9850a2bc40a0abdf8f17e3821acf
> - Pull Request desta atualização: https://github.com/casiane-boop/paris-group-copilot/pull/5
> - Entregas da sprint (detalhes técnicos para quem for revisar o código): PRs [#1](https://github.com/casiane-boop/paris-group-copilot/pull/1), [#2](https://github.com/casiane-boop/paris-group-copilot/pull/2) e [#3](https://github.com/casiane-boop/paris-group-copilot/pull/3)

## O que é o Copilot

Uma ferramenta que reúne num só lugar todos os MVPs que a empresa já construiu, para que cada produto novo aproveite o que já existe em vez de começar do zero.

## Por que importa (valor)

Hoje cada MVP leva cerca de **200 horas** de desenvolvimento. Reaproveitando o que já existe, a meta é **140 horas (30% a menos)**. Com uma estimativa de **R$ 200 por hora** e **15 MVPs por ano**:

| | Por MVP | Por ano (15 MVPs) |
|---|---|---|
| Hoje: ~200 h × R$ 200 | R$ 40.000 | R$ 600.000 |
| Com o Copilot: ~140 h × R$ 200 | R$ 28.000 | R$ 420.000 |
| **Economia** | **R$ 12.000** | **R$ 180.000** |

*Valores estimados (custo por hora e volume de MVPs ainda não medidos com dados reais).*

## O que está funcionando

Três telas prontas e testadas:

- **Projetos:** cadastro dos projetos em andamento.
- **Catálogo de MVPs:** cada MVP com nome, o que resolve, link do código, responsável, status e tecnologia, com busca e filtros.
- **Decisões Técnicas:** acompanhamento de cada decisão até ser revisada.

🎥 **Demo (3 min):** [https://www.loom.com/share/486c9850a2bc40a0abdf8f17e3821acf](https://www.loom.com/share/486c9850a2bc40a0abdf8f17e3821acf)

## Decisões tomadas nesta sprint

1. **Backend em Python para ganhar velocidade.** Escolhemos o caminho mais rápido para colocar o produto de pé. A migração para o padrão TypeScript da empresa está em avaliação (ver bloqueios).
2. **Bloqueio de informação errada no cadastro.** O sistema recusa produto sem nome, campo vazio e link que não é link, o que dá **mais confiabilidade às informações** do catálogo.
3. **Cadastro só depois do login.** Optamos por esperar o login para que não entrem dados sem controle, o que geraria **retrabalho** depois.

## Bloqueios ativos

| Bloqueio | Dono | Prazo |
|---|---|---|
| Login, permissões (quem edita, apaga e aprova) e histórico de mudanças | Tech lead | 17/12 |
| Definição da API: manter Python ou migrar para TypeScript | Casiane (leva ao tech lead) | 07/12 |
| Como recuperar todos os MVPs da empresa | Casiane | 17/12 |

## Próximos passos

Com o login e a definição da API, liberamos a primeira versão do Copilot. Na sequência, os desenvolvedores cadastram os MVPs reais (até 01/01/2027) junto com os times técnicos, e o tech lead valida os dados (até 16/01/2027). O resultado é **um único repositório com todas as informações** para os próximos lançamentos.
