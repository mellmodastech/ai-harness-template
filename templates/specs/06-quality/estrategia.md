---
id: "{{PREFIX}}-QUALITY-ESTRATEGIA"
title: "Estratégia de Qualidade, Padrões de Código e Commits — {{PROJECT_NAME}}"
type: doc
status: draft
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Estratégia de Qualidade

## Gate único
`{{VERIFY_CMD}}` = lint (`{{LINT_CMD}}`) + typecheck (`{{TYPECHECK_CMD}}`) + test (`{{TEST_CMD}}`) + build (`{{BUILD_CMD}}`).
Nenhuma task fecha sem este gate verde.

## DoR / DoD
- **DoR:** spec+design aprovados; dependências/schema conferidos.
- **DoD:** gate verde; `@spec` no código; sem logging proibido; sem segredo/PII em log; `tasks.md` e `HANDOFF.md` atualizados.

## Pirâmide de testes
TODO: unit → integração → e2e (proporções e ferramentas da stack).

## Padrões de código
- Lint estrito com zero warnings.
- Typecheck strict (quando a linguagem oferecer).
- Sem `any`/`as Tipo` em entradas externas sem validação de schema.
- Proibido logging de debug (`console.log`/`print` solto) em código de produção.

## Padrões de commit (validados por regex no CI)
```
[{{PREFIX}}-<MOD>-<NNN>] <tipo>: <descrição>
```
- `<MOD> ∈ { {{MODULES}} }` ou `CONSTITUTION`.
- `<tipo> ∈ { feat, fix, refactor, perf, test, docs, chore, ci }`.
- `<descrição>`: 5–72 caracteres.
- **Sem** trailers de atribuição de IA (`Co-authored-by` de IA / `Generated with`).

## Observabilidade
- Log estruturado em `stdout` com `requestId` propagado.
- Proibido logar PII ou segredos.
