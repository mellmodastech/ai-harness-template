---
id: "{{PREFIX}}-ARCH-OVERVIEW"
title: "Arquitetura — Visão Geral ({{PROJECT_NAME}})"
type: doc
status: draft
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Arquitetura — Visão Geral

## Stack
- **Linguagem:** {{LANGUAGE}}
- **Framework:** {{FRAMEWORK}}
- **Build/Runtime:** {{BUILD_IMAGE}} → {{RUNTIME_IMAGE}}
- **Gate único:** `{{VERIFY_CMD}}`

## Camadas e fronteiras
- **Borda (fina):** TODO — onde entram requisições/CLI/UI (validar entrada e delegar).
- **Domínio/servidor:** TODO — toda a lógica de negócio, autorização e acesso a dados.
- **Dados:** TODO — banco/migrations.

Regra: a borda nunca contém lógica de negócio; o domínio nunca importa UI.

## Execução
1 único container Docker, multi-stage, usuário não-root, healthcheck em `{{HEALTH_PATH}}`.

## Decisões
Ver `adr/` (ADR-001 em diante).
