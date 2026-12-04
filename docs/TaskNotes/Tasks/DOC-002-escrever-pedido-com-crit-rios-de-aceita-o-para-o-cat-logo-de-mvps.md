---
uid: doc-002
status: done
priority: normal
scheduled: 2026-12-02
completed: 2026-12-02
pomodoros: 0
createdBy: casiane-boop
tags:
- task
- doc
ai:
  parallelParts: 0
  needsReview: false
  uncertainty: low
  hintsInferred: true
---

# Escrever pedido com critérios de aceitação para o catálogo de MVPs

Pedido da Casiane para o Claude Code (página /catalogo):

> Crie a página /catalogo com um formulário para cadastrar MVPs recuperados, com os campos: Nome do MVP (obrigatório; precisa ter pelo menos uma letra ou número, não aceitar só caracteres especiais); O que resolve (obrigatório); Onde o código está salvo (obrigatório; link válido começando com http:// ou https://); Responsável (obrigatório); Status (obrigatório, lista fechada: Em uso, Pausado, Descontinuado, Precisa de ajustes, Pronto para reaproveitar); Stack usada (obrigatório, lista fechada, uma por MVP: Next.js + tRPC (chassi Full-TS), Next.js + FastAPI (Python), Remix, React Native / Expo, Outra). Ao salvar, mostre todos os MVPs cadastrados numa listagem com filtro por status e por stack e barra de busca pelo nome do MVP ou por palavras contidas em "o que resolve". Pronto quando: (1) eu cadastrar 2 MVPs recuperados e ver os dois na listagem; (2) ao filtrar por um status ou por uma stack, aparecem só os MVPs correspondentes; (3) ao buscar pelo nome ou por uma palavra de "o que resolve", aparece só o MVP correspondente.

## Subtasks

- [x] Escrever o pedido com o quê + regras + "pronto quando"
- [x] Revisar pontos onde o agente teria que adivinhar (status, stack, link, filtro, busca)
