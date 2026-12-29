---
id: "{{ID}}"
title: "{{TITLE}} — Design"
type: design
status: draft
module: "{{MODULE}}"
author: "{{AUTHOR}}"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Design Técnico — {{TITLE}}

## 1. Rotas / endpoints
Contratos HTTP, métodos e status codes (ou entrypoint equivalente da stack).

## 2. Camada de domínio / servidor
Services, schemas de validação, helpers e regras de autorização/PII (zero import de UI).

## 3. Dados
Tabelas/coleções tocadas, queries parametrizadas (sem `SELECT *`), índices usados e paginação keyset.
**Conferir `migrations/` — não inventar colunas.**

## 4. Performance, cache e observabilidade
SLA esperado (p95), política de cache (conservadora) e eventos de log estruturado com `requestId`.

## 5. Decisões / trade-offs
Links para ADRs relevantes em `specs/03-architecture/adr/`.
