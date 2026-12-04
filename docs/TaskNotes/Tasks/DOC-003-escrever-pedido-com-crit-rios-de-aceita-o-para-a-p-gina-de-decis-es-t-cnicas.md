---
uid: doc-003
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

# Escrever pedido com critérios de aceitação para a página de Decisões Técnicas

Pedido da Casiane para o Claude Code (página /decisoes):

> Crie a página /decisoes com um formulário de título e responsável, ambos obrigatórios (o título precisa ter pelo menos uma letra ou número). Toda decisão começa com o status "Não iniciada". Status (Não iniciada, Pendente, Decidida, Revisada) aparece só na listagem e pode ser alterado nela, inclusive voltando atrás, por uma lista de seleção em cada linha. A data é automática e guarda quando foi a última mudança. Pronto quando: (1) ao incluir as decisões do meu handoff, é possível visualizá-las na listagem; (2) ao mudar uma decisão para Decidida e depois voltar para Pendente, o status e a data aparecem atualizados na listagem.

## Subtasks

- [x] Escrever o pedido com o quê + regras + "pronto quando"
- [x] Revisar pontos onde o agente teria que adivinhar (status no formulário, data, como mudar o status, pronto quando)
