---
uid: chore-001
status: done
priority: normal
scheduled: 2026-12-02
completed: 2026-12-02
timeEstimate: 30
pomodoros: 0
createdBy: casiane-boop
firstStartedAt: 2026-12-02T13:40:40.890965Z
tags:
- task
- chore
ai:
  parallelParts: 0
  needsReview: false
  uncertainty: low
  hintsInferred: true
---

# Revisar o que foi criado na página /projetos

Revisar o que o agente construiu na FEAT-001: o que aceitar, o que pedir para mudar.

## Subtasks

- [x] Conferir cada critério do pedido na tela
- [x] Registrar o que foi aceito e o que foi rejeitado
- [x] Abrir o Pull Request com o modelo da Paris

## Notes

### Revisão da Casiane (02/12/2026)

Critério de pronto testado na tela: 2 projetos criados (Projeto Beta 1, Projeto Master 1) e os dois apareceram na listagem.

**Aceito:**
- Formulário com os 4 campos e status em lista fechada (Descoberta, MVP, Em teste, Concluído).
- Data de criação automática.
- Bloqueio de salvar com campo vazio.
- Listagem com os mais recentes primeiro.

**Rejeitado / pedido de mudança:**
- Data sem horário → pedido: mostrar data **e hora** de criação. ✅ Ajustado.
- Nome do projeto aceitava só caracteres especiais (ex.: ".") → pedido: exigir pelo menos uma letra ou número. ✅ Ajustado na tela e na API.
- Projeto "." criado antes da regra → apagado.

**Bug encontrado no ajuste (pelo agente):** a validação do nome também era aplicada na listagem e quebrava a lista com o registro antigo. Corrigido: a regra vale só para novos cadastros.
