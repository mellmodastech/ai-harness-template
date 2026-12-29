---
id: "{{PREFIX}}-SPECS-INDEX"
title: "Índice das Specs (SDD) — {{PROJECT_NAME}}"
type: doc
status: ready
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Specs — {{PROJECT_NAME}} (SDD)

Spec-Driven Development: **nada é implementado sem uma spec/task**. A IA lê
[`00-constitution.md`](00-constitution.md) **primeiro**, depois a spec da feature, antes de codar.

## Ciclo de uma feature
```
spec.md (o quê + EARS)  →  design.md (como)  →  tasks.md (passos)  →  código (@spec)
                         revisão ↑ aprova cada etapa antes de avançar
```

## Estrutura
- [`00-constitution.md`](00-constitution.md) — princípios invioláveis (ler sempre).
- `01-product/` — PRD e escopo por fase.
- `02-domain/` — glossário e modelo de domínio (regras de negócio).
- `03-architecture/` — visão técnica e `adr/`.
- `04-data/` — mapa de dados/schema e ETL.
- `05-security/` — auth, segredos, PII/LGPD, hardening.
- `06-quality/` — estratégia (DoR/DoD, testes), padrões de código e commits, observabilidade.
- `features/NNN-slug/` — `spec.md` → `design.md` → `tasks.md` por feature.
- `_templates/` — modelos com frontmatter YAML.

## Convenções
- **Frontmatter obrigatório** em todo `.md` (ver `_templates/`).
- **IDs:** `{{PREFIX}}-<MOD>-<NNN>` — `MOD ∈ { {{MODULES}} }`.
- **Código:** header `@spec: {{PREFIX}}-<MOD>-<NNN>`. **Commit:** `[{{PREFIX}}-<MOD>-<NNN>] feat: …`.
- **Status:** `draft → ready → in-progress → in-review → done` (ou `superseded`).

## Novas specs
`{{NEW_SPEC_CMD}} <slug> "<Título>" <MOD>` — gera a tríade já com frontmatter carimbado.

## Features
Status board em [`features/_index.md`](features/_index.md).
