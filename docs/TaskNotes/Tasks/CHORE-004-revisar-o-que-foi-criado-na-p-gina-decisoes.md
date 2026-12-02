---
uid: chore-004
status: done
priority: normal
scheduled: 2026-12-02
completed: 2026-12-02
pomodoros: 0
createdBy: casiane-boop
firstStartedAt: 2026-12-02T20:22:35.239062Z
filesTouched:
- api/app/main.py
- docs/TaskNotes/Tasks/CHORE-004-revisar-o-que-foi-criado-na-p-gina-decisoes.md
- docs/TaskNotes/Tasks/FEAT-003-implementar-login-e-edi-o-exclus-o-de-mvps-com-al-ada-de-aprova-o.md
- docs/TaskNotes/Tasks/FEAT-004-construir-a-p-gina-decisoes-cadastro-listagem-e-mudan-a-de-status.md
- docs/TaskNotes/Tasks/TASK-005-cadastrar-as-decis-es-t-cnicas-do-projeto-na-p-gina-decisoes.md
- docs/TaskNotes/Tasks/TASK-006-analisar-as-decis-es-t-cnicas-cadastradas.md
- src/app/decisoes/page.tsx
commits:
- 86f9fc5
- 58a78fb
tags:
- task
- chore
ai:
  parallelParts: 0
  needsReview: false
  uncertainty: low
  hintsInferred: true
---

# Revisar o que foi criado na página /decisoes

Revisar o scaffold da FEAT-004: o que aceitar, o que pedir para mudar.

## Subtasks

- [x] Conferir cada critério do pedido na tela
- [x] Registrar o que foi aceito e o que foi rejeitado
- [x] Abrir o Pull Request com o modelo da Paris

## Notes

Revisão da Casiane do scaffold da FEAT-004 (02/12/2026):

- **Testado na tela:** decisões do handoff cadastradas ("Python x Typescript" e "Login com alcada"); status mudado para Decidida/Revisada e de volta para Pendente, com status e data atualizados na listagem.
- **Rejeitado → mudado:** ordem pela data de cadastro. Agora a lista é ordenada pela **última mudança** — "mostra o que foi alterado primeiro; para o usuário, aparecer as últimas ajustadas pode facilitar a busca, assim como as que ainda não sofreram mudanças".
- **Aceito:** mostrar só a "Última mudança" — "para o usuário a data da última modificação é a mais relevante, já que mostra quando a decisão teve alteração".
- **Aceito:** escolher o mesmo status não muda a data — "o status não se altera, não sendo necessária a mudança de data".
- **Aceito sem outras mudanças:** formulário (título e responsável), status inicial "Não iniciada", seleção de status por linha.
- Ajuste de dados: "Python x Typescript" ficou "Revisada" após o teste; corrigida para **Pendente** para bater com o handoff (TASK-001).
