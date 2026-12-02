---
uid: chore-002
status: done
priority: normal
scheduled: 2026-12-02
completed: 2026-12-02
pomodoros: 0
createdBy: casiane-boop
firstStartedAt: 2026-12-02T20:00:31.923685Z
filesTouched:
- docs/TaskNotes/Tasks/CHORE-002-revisar-o-que-foi-criado-na-p-gina-catalogo.md
- docs/TaskNotes/Tasks/CHORE-003-validar-os-dados-do-cat-logo-e-criar-testes-automatizados.md
- docs/TaskNotes/Tasks/FEAT-002-construir-a-p-gina-catalogo-cadastro-listagem-filtro-e-busca.md
- docs/TaskNotes/Tasks/FEAT-003-implementar-login-e-edi-o-exclus-o-de-mvps-com-al-ada-de-aprova-o.md
- docs/TaskNotes/Tasks/TASK-004-cadastrar-os-mvps-reais-no-cat-logo.md
- src/app/catalogo/page.tsx
commits:
- a4b8969
- 29826d3
- '9543926'
tags:
- task
- chore
ai:
  parallelParts: 0
  needsReview: false
  uncertainty: low
  hintsInferred: true
---

# Revisar o que foi criado na página /catalogo

Revisar o scaffold da FEAT-002: o que aceitar, o que pedir para mudar.

## Subtasks

- [x] Conferir cada critério do pedido na tela
- [x] Registrar o que foi aceito e o que foi rejeitado
- [x] Abrir o Pull Request com o modelo da Paris

## Notes

Revisão da Casiane do scaffold da FEAT-002 (02/12/2026):

- **Testado na tela:** 2 MVPs cadastrados (MVP Teste 1 e MVP Teste 2); filtro por status/stack e busca funcionaram.
- **Aceito:** busca sem diferenciar maiúsculas nem acentos — "na digitação rápida isso ajuda o usuário a buscar independente da ortografia estar correta ou não".
- **Rejeitado → mudado:** busca exigindo todas as palavras. Agora basta qualquer uma — "se forem exatas e não soubermos quais são, a busca se torna mais difícil para o usuário".
- **Rejeitado → mudado:** data de cadastro fora da tabela. Agora há a coluna "Cadastrado em" com data e hora.
- **Aceito sem outras mudanças:** formulário, validações (nome, link, campos obrigatórios), listas de status e stack, filtros e listagem.
