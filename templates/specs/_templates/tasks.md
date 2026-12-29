---
id: "{{ID}}"
title: "{{TITLE}} — Tasks"
type: tasks
status: draft
module: "{{MODULE}}"
author: "{{AUTHOR}}"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Tasks — {{TITLE}}

Cada task tem ID rastreável (`@spec` no código, `[ID]` no commit) e status.

| Task | Descrição | Status |
|------|-----------|--------|
| {{ID}}-T1 | … | ☐ todo |

## Definition of Ready (DoR)
- [ ] Spec e design aprovados
- [ ] Dependências/tabelas conferidas em `migrations/`

## Definition of Done (DoD)
- [ ] Código com header `@spec: {{ID}}`
- [ ] Lint e typecheck verdes
- [ ] `{{VERIFY_CMD}}` verde (test + build ok)
- [ ] Sem logging proibido e sem segredo/PII em log
- [ ] Doc/status atualizados (`tasks.md`, `HANDOFF.md`)
