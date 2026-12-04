---
uid: feat-003
status: open
priority: high
due: 2026-12-17
scheduled: 2026-12-02
pomodoros: 0
createdBy: casiane-boop
tags:
- task
- feat
ai:
  parallelParts: 0
  needsReview: true
  uncertainty: med
  hintsInferred: true
---

# Implementar login, alçadas de aprovação e histórico de decisões

Responsável: Tech lead · Prazo: 15 dias (até 17/12/2026)

Decisão pendente mais crítica do handoff do catálogo: sem login, o sistema não diferencia tech lead de desenvolvedor, e sem edição/exclusão um MVP cadastrado errado fica errado. Trava o cadastro dos MVPs reais (TASK-004) e das decisões técnicas (TASK-005).

Regras definidas pela Casiane:
- Catálogo: só tech leads editam ou apagam MVPs; desenvolvedores só depois da aprovação de um tech lead.
- Decisões: só tech leads marcam uma decisão como Decidida ou Revisada; o histórico de mudanças de status (quando, status, quem mudou) fica guardado.

## Subtasks

- [ ] Login com identificação de tech lead e desenvolvedor
- [ ] Edição e exclusão de MVP restritas a tech lead
- [ ] Pedido de edição/exclusão por desenvolvedor com aprovação do tech lead
- [ ] Decisões: só tech lead marca Decidida ou Revisada
- [ ] Decisões: guardar histórico de mudanças de status (quando, status, quem mudou)
