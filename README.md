# AI Harness Template — SDD Stack-Agnostic

Kit reutilizável para instalar, em qualquer projeto novo (Node, Python, Rust, Go, ...), o harness de desenvolvimento assistido por IA usado como referência no Toca Fina: documentação de agente (`AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`), pasta `specs/` (Spec-Driven Development), GitHub Actions (commit-lint + quality gate + Docker/GHCR) e containerização multi-stage.

## Conteúdo

```
ai-harness-template/
├── PROMPT.md                 # ← META-PROMPT (cole inteiro no agente no projeto novo)
├── README.md                 # este arquivo
└── templates/                # arquivos-base com placeholders {{...}}
    ├── CLAUDE.md
    ├── AGENTS.md
    ├── HANDOFF.md
    ├── Dockerfile
    ├── docker-compose.yml
    ├── .dockerignore
    ├── scripts/new-spec.mjs
    ├── .github/workflows/ci.yml
    └── specs/
        ├── 00-constitution.md
        ├── _index.md
        ├── _templates/{spec,design,tasks,adr,doc}.md
        ├── features/_index.md
        └── 01-product/ … 06-quality/ (rascunhos)
```

## Como usar num projeto novo

1. Copie `templates/` para a raiz do projeto novo, ou simplesmente deixe o kit acessível.
2. Abra o agente de IA no projeto e cole o conteúdo de **`PROMPT.md`** como primeira instrução.
3. O agente preenche o bloco `CONTEXTO DA STACK` (§1 do prompt), substitui os placeholders e adapta lint/typecheck/test/build/Docker/CI à stack — usando a tabela de adaptação (§6).
4. Confira o checklist de aceite (§12) que o agente devolve.

## Placeholders

| Placeholder | Significado |
|---|---|
| `{{PROJECT_NAME}}` | Nome do projeto |
| `{{PREFIX}}` | Prefixo dos IDs de spec (ex.: `TF`, `ACME`) |
| `{{MODULES}}` | Módulos de domínio (ex.: `INFRA, ARCH, API, DATA`) |
| `{{OWNER_NAME}}` / `{{OWNER_EMAIL}}` | Responsável |
| `{{LANGUAGE}}`, `{{FRAMEWORK}}`, `{{PACKAGE_MANAGER}}` | Stack |
| `{{INSTALL_CMD}}`, `{{LINT_CMD}}`, `{{FORMAT_CMD}}`, `{{TYPECHECK_CMD}}`, `{{TEST_CMD}}`, `{{BUILD_CMD}}`, `{{VERIFY_CMD}}` | Comandos canônicos |
| `{{BUILD_IMAGE}}`, `{{RUNTIME_IMAGE}}` | Imagens Docker (build/runtime) |
| `{{APP_PORT}}`, `{{HEALTH_PATH}}` | Porta e rota de healthcheck |
| `{{REGISTRY}}` | Registry da imagem (ex.: `ghcr.io/<owner>/<repo>`) |
| `{{NEW_SPEC_CMD}}` | Comando que gera nova tríade SDD (ex.: `node scripts/new-spec.mjs`) |

## Referência de origem

Extraído do harness do repositório **Toca Fina** (Next.js App Router + PostgreSQL/Supabase + Bun + Docker + GitHub Actions), generalizado para qualquer stack.
