---
id: "{{PREFIX}}-HANDOFF"
title: "HANDOFF — {{PROJECT_NAME}}"
type: doc
status: in-progress
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# HANDOFF — Estado Atual ({{PROJECT_NAME}})

> Atualizado ao fim de cada tarefa. Quem pega o projeto do zero lê este arquivo antes de qualquer coisa.

## Fase / Objetivo corrente
Bootstrap do harness (SDD, CI, Docker). Próxima fase: fechar o backlog e gerar a primeira tríade SDD.

## Pronto
- Harness instalado (`AGENTS.md`, `CLAUDE.md`, `specs/`, CI, Docker).

## Em andamento
- (nenhum)

## Próximos passos
1. Preencher `specs/01-product/prd.md`, `specs/02-domain/glossario.md` e `specs/05-security/hardening.md` (dono do produto).
2. Definir o backlog da Fase 1 em `specs/features/_index.md`.
3. Gerar a primeira tríade com `{{NEW_SPEC_CMD}} <slug> "<Título>" <MOD>`.

## Decisões abertas / Bloqueios
- (nenhum)

## Como rodar localmente
```bash
{{INSTALL_CMD}}
{{VERIFY_CMD}}
docker compose up -d
```

## Mapa rápido de pastas
- `specs/` — documentação SDD (constituição, índices, features)
- `src/` (ou equivalente) — código-fonte
- `scripts/` — automação auxiliar (`new-spec`)
- `.github/workflows/` — CI/CD
