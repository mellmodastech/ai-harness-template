---
id: "{{PREFIX}}-CONSTITUTION"
title: "Constituição de Engenharia — {{PROJECT_NAME}}"
type: constitution
status: ready
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Constituição — Princípios Invioláveis ({{PROJECT_NAME}})

> A IA (e qualquer dev) **lê este arquivo primeiro**, antes de planejar ou codar.

## 1. Backlog e Specs antes de qualquer código
**Padrão inviolável:** o backlog completo da fase (`specs/features/_index.md`) e a tríade completa (`spec.md` + `design.md` + `tasks.md`) de **todas as features da fase** devem estar fechados e aprovados **antes de escrever a primeira linha de código**.
Fluxo obrigatório: `backlog fechado → spec.md (EARS) → design.md → tasks.md → código`. Sem spec aprovada, não codar.

## 2. Não alucinar contexto
Proibido inventar tabela, coluna, endpoint, dependência ou variável. **Conferir sempre** `migrations/` (ou fonte canônica de schema do projeto) e o código existente antes de escrever query, ETL ou tipo.
Em dúvida, perguntar — não adivinhar.

## 3. Stack real (1 container · desacoplado por camadas)
- **{{LANGUAGE}} + {{FRAMEWORK}}** em **1 único container Docker** (`{{BUILD_IMAGE}}` no build → `{{RUNTIME_IMAGE}}` no runner).
- **Lógica de negócio pura** na camada de domínio/servidor (zero import de UI) exposta via borda fina (handler/controller) e healthcheck em `{{HEALTH_PATH}}`.
- **Validação** de toda entrada/env por schema na borda; **logging estruturado** em `stdout`.
- **GitHub Flow**: `main` sempre deployável; trabalho em branch curta via PR.

## 4. Integridade de domínio (regras de negócio)
<!-- Preencher com o dono do produto: as regras de negócio invioláveis do domínio.
     Exemplos do projeto de origem (remover/adaptar):
     - Nunca misturar sources distintos em KPIs.
     - Ruído operacional nunca entra em KPIs.
     - Campo X obrigatório quando status = Y. -->
- TODO (dono do produto).

## 5. Dados, legado e LGPD
- FKs reais e chaves naturais preservadas para ETL idempotente (`UPSERT`), quando houver legado.
- Datas válidas (`timestamptz`/`date`), saneando inválidas para `NULL`.
- **LGPD/PII:** a trava de dados sensíveis vive no **servidor/banco** (nunca "escondendo na tela"). Perfis sem permissão nunca recebem PII.

## 6. Performance e cache conservador
- Endpoint crítico com SLA p95 (definir na spec da feature).
- **Nunca `SELECT *`** em listas; usar **paginação keyset** (`cursor`), nunca `OFFSET` em timelines.
- **Nunca cachear** dados com PII, dinheiro ou filtrados por escopo/credencial; cache compartilhado só para catálogos públicos/estáveis.

## 7. Rastreabilidade e Padrões de Código
- Código novo: header `@spec: {{PREFIX}}-<MOD>-<NNN>`.
- Commit: `[{{PREFIX}}-<MOD>-<NNN>] <tipo>: <descrição>` (tipos fechados, validado por regex no CI, sem atribuição de IA).
- Regras completas de lint/typecheck/commits: [`06-quality/estrategia.md`](06-quality/estrategia.md).
- Todo `.md` em `specs/` com frontmatter YAML padrão.

## 8. Qualidade (Definition of Done)
Nenhuma task fecha sem: `{{VERIFY_CMD}}` verde (lint + typecheck + test + build com 0 erros), sem logging proibido, sem segredo/PII em log, `tasks.md` e `HANDOFF.md` atualizados.

## 9. Escopo vivo
O escopo de cada fase vive em `specs/01-product/prd.md` e `specs/features/_index.md`. Mudanças de rumo viram **ADR** em `03-architecture/adr/`.
