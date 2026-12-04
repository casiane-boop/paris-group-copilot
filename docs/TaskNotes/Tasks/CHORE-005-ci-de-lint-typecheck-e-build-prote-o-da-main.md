---
uid: chore-005
status: done
priority: high
scheduled: 2026-12-04
completed: 2026-12-04
pomodoros: 0
createdBy: casiane-boop
firstStartedAt: 2026-12-04T16:26:48.393014Z
filesTouched:
- .github/workflows/ci.yml
- README.md
- docs/TaskNotes/Tasks/CHORE-005-ci-de-lint-typecheck-e-build-prote-o-da-main.md
- package.json
commits:
- ba58444
- 3eb1501
- 4b277aa
tags:
- task
- chore
ai:
  parallelParts: 0
  needsReview: false
  uncertainty: low
  hintsInferred: true
---

# CI de lint, typecheck e build + proteção da main

Responsável: Casiane

Módulo 3, Lição 4. Regra do time: nada entra na `main` sem PR e sem o inspetor (CI) verde.

## Subtasks

- [x] Fechar a pilha de PRs na main (#1, #2, #3, #5, #6), decisão da Casiane
- [x] Workflow `.github/workflows/ci.yml`: lint + typecheck + build em todo PR contra a main
- [x] Variáveis do build no CI: valores de teste, não reais (decisão da Casiane)
- [x] PR de exemplo (#7) com o check verde. A 1ª rodada pegou o `LayoutProps` faltando num computador limpo; corrigido com `next typegen`
- [x] Proteção da main: PR obrigatório + check "Lint, typecheck e build" obrigatório, valendo também para a dona; 0 aprovações enquanto ela for a única pessoa (decisão da Casiane). Push direto testado e recusado (GH006)
- [x] CI na main (PR #7 com merge) e selo de status no README (PR de exemplo)
