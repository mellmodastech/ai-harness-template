---
id: "{{PREFIX}}-DATA-SCHEMA"
title: "Mapa de Dados / Schema — {{PROJECT_NAME}}"
type: doc
status: draft
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Mapa de Dados / Schema

## Fonte canônica do schema
TODO: apontar para a pasta de migrations/schema real do projeto (ex.: `migrations/`).
**Não inventar tabela/coluna — sempre conferir aqui e nas migrations.**

## Convenções
- FKs reais; chaves naturais preservadas para ETL idempotente (`UPSERT`).
- Datas em `timestamptz`/`date` válidas.
- Campos sensíveis/PII marcados explicitamente.
- Queries: projeção explícita (sem `SELECT *`), paginação keyset em listas extensas.

## Tabelas / entidades
TODO
