# META-PROMPT — Bootstrap de Harness para Agentes de IA (SDD · Stack-Agnostic)

> **O que é este arquivo:** um prompt extenso e reutilizável para ser colado (ou lido como skill) no início de **qualquer projeto novo**, em **qualquer stack** (Node/TypeScript, Python, Rust, Go, Java, etc.).
> **O que ele produz:** o "harness" completo de engenharia assistida por IA — `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`, pasta `specs/` inteira (constituição, índices, templates, features), gerador de specs, GitHub Actions (commit-lint, quality gate, Docker/GHCR) e Dockerfile/docker-compose.
> **Referência de origem:** o harness do repositório Toca Fina (Next.js + PostgreSQL), **generalizado** — nada aqui é acoplado a uma linguagem ou framework. Onde a origem era específica de Node/Next, este prompt oferece o **adapter por stack**.

---

## COMO USAR

1. Num projeto novo (ou existente sem harness), abra o agente de IA no diretório do repositório.
2. Cole **este arquivo inteiro** como primeira instrução, junto com a pasta `templates/` deste kit (copie-a para o projeto antes, ou referencie o caminho do kit).
3. O agente preenche as variáveis da **§1 (Levantamento)**, copia/adapta `templates/**` para a raiz do projeto e entrega o checklist final da **§12**.

Instrução de abertura para o agente (é o começo da sua execução):

> Você é um arquiteto de software sênior + engenheiro de plataforma. Sua missão é instalar, neste repositório, um **harness de desenvolvimento guiado por especificações (SDD — Spec-Driven Development)** para agentes de IA, seguindo integralmente as seções abaixo. Você **não** implementa features do produto — você cria a infraestrutura de processo, documentação, automação e containerização. Onde houver `{{PLACEHOLDER}}`, você substitui pelos valores levantados na §1. Onde a stack do projeto divergir dos exemplos, você usa a tabela de adaptação da §6. Não invente domínio de negócio: o harness é genérico e ganha as regras específicas do projeto nas seções marcadas "preencher com o dono do produto".

---

## §1 — Levantamento (obrigatório antes de gerar qualquer arquivo)

Faça este levantamento **nesta ordem** e registre as respostas num bloco `CONTEXTO DA STACK` que você manterá durante toda a execução.

### 1.1 Inspeção automática (sem perguntar ao usuário)
Detecte o que já existir no repositório e reporte o que encontrou:
- Arquivos de manifesto: `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `pom.xml`, `build.gradle`, `Gemfile`, `mix.exs`, etc.
- Lockfiles (indicam o gerenciador de pacotes oficial).
- Lint/format/typecheck configs (`eslint.config.*`, `ruff.toml`/`[tool.ruff]`, `mypy.ini`/`[tool.mypy]`, `clippy.toml`, `rustfmt.toml`, `biome.json`, `.prettierrc`).
- Framework web/CLI/worker (se houver), banco de dados e migrations (`migrations/`, `db/`, `prisma/`, `alembic/`, `supabase/migrations/`).
- Docker existente (`Dockerfile`, `docker-compose.yml`, `.dockerignore`), CI existente (`.github/workflows/`).
- Documentação existente (`README.md`, `docs/`, `.md` soltos na raiz).
- Repositório git: está inicializado? Remoto? Branch principal (`main`/`master`)? Usuário git configurado (`git config user.name` / `user.email`)?

### 1.2 Perguntas ao usuário (use `AskUserQuestion`; no máximo 4 perguntas agrupadas; só pergunte o que NÃO for dedutível do repo)
1. **Identidade do projeto:** nome de exibição, prefixo curto para IDs de spec (ex.: `TF`, `NT`, `ACME` — 2–4 letras maiúsculas), e nome/e-mail do responsável (fallback: `git config`).
2. **Módulos de domínio para IDs:** liste curta de módulos (ex.: `INFRA, ARCH, API, WEB, DATA, ETL, AUTH, ANLY`) — usados no formato de ID `{{PREFIX}}-<MOD>-<NNN>` e no regex do commit-lint.
3. **Stack e comandos canônicos** (preencher a partir da §6 se o agente já detectou; perguntar só se ambíguo): gerenciador de pacotes, runtime de produção, comando de lint, typecheck, teste, build e o **comando agregado `verify`**.
4. **Política de container/deploy:** nome da imagem em `{{REGISTRY}}` (padrão `ghcr.io/<owner>/<repo>`), se o CI deve fazer build & push na `main`, e se há banco/serviço auxiliar no `docker-compose` local.

### 1.3 Bloco `CONTEXTO DA STACK` (modelo)
```
PROJECT_NAME      = {{PROJECT_NAME}}
PREFIX            = {{PREFIX}}                 # ex.: ACME
MODULES           = {{MODULES}}                # ex.: INFRA, ARCH, API, DATA
OWNER             = {{OWNER_NAME}} <{{OWNER_EMAIL}}>
LANGUAGE          = {{LANGUAGE}}               # ex.: TypeScript, Python 3.12, Rust 1.80
FRAMEWORK         = {{FRAMEWORK}}              # ex.: Next.js App Router | FastAPI | Axum | N/A
PACKAGE_MANAGER   = {{PACKAGE_MANAGER}}        # ex.: bun | uv | cargo
INSTALL_CMD       = {{INSTALL_CMD}}            # ex.: bun install --frozen-lockfile
LINT_CMD          = {{LINT_CMD}}
FORMAT_CMD        = {{FORMAT_CMD}}
TYPECHECK_CMD     = {{TYPECHECK_CMD}}
TEST_CMD          = {{TEST_CMD}}
BUILD_CMD         = {{BUILD_CMD}}
VERIFY_CMD        = {{VERIFY_CMD}}             # DEVE encadear lint + typecheck + test + build
BUILD_IMAGE       = {{BUILD_IMAGE}}            # ex.: oven/bun:1-alpine | python:3.12-slim | rust:1.80-slim
RUNTIME_IMAGE     = {{RUNTIME_IMAGE}}          # ex.: node:20-alpine | python:3.12-slim | debian:bookworm-slim
APP_PORT          = {{APP_PORT}}               # ex.: 3000 | 8000
HEALTH_PATH       = {{HEALTH_PATH}}            # ex.: /api/health | /healthz
REGISTRY          = {{REGISTRY}}               # ex.: ghcr.io/<owner>/<repo>
```

**Regra:** se a stack / comandos ainda não existirem (projeto zerado), você **define** a stack padrão recomendada para a linguagem escolhida pelo usuário (ver §6), registra-a no `CONTEXTO DA STACK` e **cria os arquivos de configuração de lint/typecheck/test** mínimos correspondentes (apenas config, sem código de produto), para que o harness já nasça verificado. Se algo não depender de escolha (ex.: `verify` encadeando os demais), decida e documente — não abra pergunta nova.

---

## §2 — Filosofia do harness (os princípios que TODO arquivo deve refletir)

Estes princípios são o núcleo do harness e devem aparecer, explícitos ou implícitos, em `AGENTS.md` e `specs/00-constitution.md`:

1. **Spec antes de código (SDD).** O backlog da fase e a tríade `spec.md` → `design.md` → `tasks.md` de cada feature são aprovados **antes** da primeira linha de código. Sem spec aprovada, não codar.
2. **Progressive Disclosure.** `AGENTS.md` é o ponto de entrada **curto** (< 100 linhas): mapa de leitura para `specs/` e demais docs carregados **sob demanda**. `CLAUDE.md` é um ponteiro mínimo que manda ler `AGENTS.md`.
3. **Rastreabilidade de ponta a ponta.** Todo requisito tem ID `{{PREFIX}}-<MOD>-<NNN>`; código novo carrega `@spec: <ID>`; commit carrega `[<ID>] tipo: descrição` e é validado por regex no CI.
4. **Qualidade enforçada por máquina, não por disciplina.** Lint estrito (`--max-warnings=0`-equivalente), typecheck strict, testes, build e commit-lint — tudo num **gate único `{{VERIFY_CMD}}`** rodado local e no CI antes de qualquer merge.
5. **Arquitetura em camadas com fronteiras invioláveis.** Lógica de negócio isolada da borda (HTTP/UI/CLI); borda fina delega à camada de domínio. Nenhum import cruzado proibido (enforçado por lint `no-restricted-imports` ou equivalente).
6. **Não alucinar contexto.** Proibido inventar tabela, coluna, endpoint, dependência ou variável. Conferir sempre `migrations/`, docs de schema e código existente — em dúvida, perguntar.
7. **Segurança e dados sensíveis na trava do servidor/banco** (nunca só escondido na UI). Validação de toda entrada externa na borda. Sem segredos em log, sem segredos no bundle do cliente.
8. **1 container, build reprodutível.** Multi-stage Docker (deps → build → runtime mínimo, usuário não-root, healthcheck) e `compose` para o fluxo local.
9. **CI como porteiro.** GitHub Actions com 3 jobs: commit-lint (PR), quality gate (push+PR), imagem Docker para registry (push na `main`).
10. **Guardrails de autonomia.** O agente faz sozinho o que é reversível e autorizado (§7); sempre pede aprovação humana para o que é irreversível ou sensível.

---

## §3 — Estrutura de arquivos a gerar (árvore-objetivo)

Copie `templates/**` deste kit para a **raiz do projeto** e substitua todos os `{{PLACEHOLDERS}}` conforme a §4. A árvore final esperada:

```
<raiz-do-projeto>/
├── AGENTS.md                          # ponto de entrada universal do agente (<100 linhas)
├── CLAUDE.md                          # ponteiro mínimo → AGENTS.md (usado pelo Claude Code)
├── HANDOFF.md                         # estado atual da sessão/entrega (atualizado a cada tarefa)
├── README.md                          # (se não existir) visão geral + comandos
├── .gitignore                         # (garantir) .env, segredos, artefatos de build
├── .editorconfig                      # consistência de whitespace/EOL
├── Dockerfile                         # multi-stage genérico (§8)
├── .dockerignore                      # exclui segredos, node_modules/.venv, docs, testes
├── docker-compose.yml                 # app + serviço auxiliar (db) se houver
├── scripts/
│   └── new-spec.mjs                   # gerador de tríade SDD (Node; reescrever se projeto não tiver Node)
├── specs/
│   ├── 00-constitution.md             # princípios invioláveis (template preenchido nos itens genéricos)
│   ├── _index.md                      # índice e convenções SDD
│   ├── _templates/
│   │   ├── spec.md                    # modelo EARS
│   │   ├── design.md                  # modelo design técnico
│   │   ├── tasks.md                   # modelo de tarefas DoR/DoD
│   │   ├── adr.md                     # modelo de decisão arquitetural
│   │   └── doc.md                     # modelo de doc genérico
│   ├── 01-product/prd.md              # PRD do projeto (rascunho; dono preenche)
│   ├── 02-domain/glossario.md         # glossário + regras de negócio (rascunho)
│   ├── 03-architecture/overview.md    # visão técnica + adr/ (pasta vazia com .gitkeep)
│   ├── 04-data/schema.md              # mapa de dados/migrations (rascunho)
│   ├── 05-security/hardening.md       # auth, segredos, PII/LGPD (rascunho)
│   ├── 06-quality/estrategia.md       # DoR/DoD, pirâmide de testes, padrões de commit
│   ├── features/_index.md             # status board das features (vazio na largada)
│   └── (features/NNN-slug/ criadas depois via new-spec)
└── .github/
    └── workflows/
        └── ci.yml                     # commit-lint + quality gate + docker GHCR (§9)
```

**Não sobrescreva** arquivos que já existam no projeto (README, Dockerfile, CI, configs de lint). Nesses casos: leia, reconcilie (merge manual) e relate no output final exatamente o que adaptou/omitiu e por quê.

---

## §4 — Especificação arquivo por arquivo

### 4.1 `CLAUDE.md` (raiz) — ponteiro mínimo
Conteúdo alvo (quase literal, trocando o nome do projeto):
```markdown
# CLAUDE.md

Leia e siga integralmente **[AGENTS.md](AGENTS.md)** na raiz do repositório.
Para princípios detalhados, consulte **[specs/00-constitution.md](specs/00-constitution.md)** e o estado atual em **[HANDOFF.md](HANDOFF.md)**.
```
Regra: `CLAUDE.md` **nunca** duplica regras — só aponta. (Evita divergência entre os dois.)

### 4.2 `AGENTS.md` (raiz) — entrada universal, < 100 linhas
Seções obrigatórias, nesta ordem (use `templates/AGENTS.md`):
1. **Título + tagline** com o nome do projeto e uma linha do que ele é.
2. **Projeto** — 2–4 linhas: stack real detectada/definida + modelo de execução (ex.: "1 container Docker, arquitetura em camadas X").
3. **Fluxo Obrigatório (SDD)** — a cadeia `00-constitution → HANDOFF → backlog da fase fechado (spec+design+tasks) → código → {{VERIFY_CMD}}`. Ênfase: **sem spec/task aprovados, não codar**.
4. **Comandos** — bloco cercado com os comandos reais canônicos do `CONTEXTO DA STACK` (install, verify, lint, typecheck, test, build, docker/compose, `new-spec`). Só comandos que existem de fato.
5. **Regras Invioláveis** — lista numerada enxuta (7–9 itens) com as regras §2 traduzidas para a stack: não inventar schema; desacoplamento (onde vive a lógica vs borda fina); integridade de dados de negócio (placeholder "preencher com dono do produto"); LGPD/segurança/segredos; performance (sem `SELECT *`/equivalentes, paginação em listas grandes, SLA); rastreabilidade (`@spec` no código + `[{{PREFIX}}-MOD-NNN] tipo: desc` no commit); fronteira client/server (se houver UI) + proibição de expor env ao cliente; validação de toda entrada externa na borda.
6. **Limites de Autonomia (Guardrails)** — lista "Autônomo (fazer sem perguntar)" vs "Sempre pedir aprovação humana antes".
   - Autônomo: ler `specs/`/migrations; criar/editar código da task aprovada em branch de feature; rodar `verify`; atualizar `tasks.md` e `HANDOFF.md`.
   - Sempre pedir aprovação: alterar migration já aplicada em produção; mudar `00-constitution.md` ou ADRs; adicionar dependência pesada; deploy; destruir/resetar banco; ações irreversíveis ou visíveis a terceiros (push, PR, mensagens).
7. **Mapa de Leitura Sob Demanda** — links relativos: `HANDOFF.md`, `specs/00-constitution.md`, `specs/_index.md`, `specs/features/_index.md`, docs de API/arquitetura/segurança/qualidade, schema/migrations. Só links que existam.
8. **Golden Examples (Padrão Ouro do Código)** — 2–3 caminhos reais que exemplificam o padrão (route handler + healthcheck; módulo de domínio + validação + trava de segurança). **Se o projeto está zerado**, marque a seção com `<!-- Preencher quando houver os primeiros arquivos de referência -->` e já crie o `{{HEALTH_PATH}}` como primeiro golden example.
9. **Nota de stack-agnosticismo:** frases como "Route Handler" devem virar o equivalente da stack ("controller fino", "handler HTTP"), conforme §6.

### 4.3 `HANDOFF.md` (raiz) — estado atual
`templates/HANDOFF.md`. Deve conter: data da última atualização, fase/objetivo corrente, **o que está pronto**, **o que está em andamento (com IDs)**, **próximos passos**, **decisões abertas/bloqueios**, **como rodar localmente** (comandos do `CONTEXTO DA STACK`), **mapa rápido de pastas**. É atualizado a cada tarefa concluída (isto também é regra no `AGENTS.md`).

### 4.4 `specs/00-constitution.md` — princípios invioláveis
Use `templates/specs/00-constitution.md`. Preencha: identidade, stack real (da §1.3), os 10 princípios da §2 traduzidos para a stack, a regra de "não alucinar contexto" apontando para o local real de schema/migrations do projeto, a regra de rastreabilidade (formato de ID + commit) e a "Definition of Done" (gate `{{VERIFY_CMD}}` verde + sem `console.log`/logging proibido + sem segredo/PII em log + `tasks.md`/`HANDOFF.md` atualizados). Seções de domínio de negócio (ex.: "integridade analítica do funil") entram como **placeholder** rotulado "preencher com o dono do produto".

### 4.5 `specs/_index.md` — índice e convenções
Use `templates/specs/_index.md`. Deve documentar: o ciclo `spec → design → tasks → código (@spec)`; a estrutura de pastas `specs/01-product` … `06-quality`, `features/`, `_templates/`; **convenções**: frontmatter YAML obrigatório em todo `.md` (modelo em `_templates/`), IDs `{{PREFIX}}-<MOD>-<NNN>` com a lista `{{MODULES}}`, header `@spec` no código, formato de commit, lifecycle de status `draft → ready → in-progress → in-review → done` (ou `superseded`); como criar spec nova (`{{NEW_SPEC_CMD}}`).

### 4.6 `specs/_templates/*.md` — modelos com frontmatter
Copie os 5 templates de `templates/specs/_templates/` literalmente (eles já são genéricos; só há `{{ID}}`, `{{TITLE}}`, `{{MODULE}}`, `{{AUTHOR}}`, `{{DATE}}` resolvidos pelo `new-spec`). Mantenha o esquema de frontmatter:
```yaml
id / title / type / status / module / author / created / updated / sources / supersedes
```
Notas: `spec.md` usa **requisitos EARS** (Ubíquo / Evento / Estado / Condição) em tabela `| Req | Enunciado EARS |`; `design.md` tem seções de rotas/endpoints, camada de servidor/domínio, dados/queries, performance/cache/observabilidade, trade-offs; `tasks.md` tem tabela de tasks com status + DoR + DoD; `adr.md` tem Contexto/Decisão/Consequências/Alternativas. Adapte apenas os exemplos de caminho/serviço às pastas reais da stack — mantendo as 4 seções EARS e o `@spec` no DoD.

### 4.7 `scripts/new-spec.mjs`
Copie `templates/scripts/new-spec.mjs` e ajuste as 2 constantes de topo: prefixo (`{{PREFIX}}`) e lista de módulos; o script lê `specs/features/`, calcula o próximo `NNN`, renderiza a tríade a partir de `specs/_templates/` e carimba autor (via `git config`) e data. Se o projeto **não tiver Node**, reescreva-o no runtime do projeto (ex.: `Makefile`+bash, `cargo` bin, script Python) mantendo a mesma CLI `<slug> "<Título>" <MOD>` e o mesmo output.

### 4.8 Docs de contexto em `specs/01-product` … `06-quality`
Crie cada um como **rascunho** (status `draft`) com títulos de seção pré-montados + `TODO` do dono do produto. Não invente regra de negócio:
- `01-product/prd.md` — visão, problema, público, escopo por fase.
- `02-domain/glossario.md` — termos do domínio + regras invioláveis de negócio (placeholder).
- `03-architecture/overview.md` — stack, camadas, fronteiras, 1 container; + pasta `adr/.gitkeep`.
- `04-data/schema.md` — onde vive o schema/migrations, convenções de dados, campos sensíveis.
- `05-security/hardening.md` — auth (API key/sessão + escopos), segredos via env, PII/LGPD (trava no servidor/banco), headers HTTP, rate limiting.
- `06-quality/estrategia.md` — DoR/DoD, pirâmide de testes, **padrões de código e commits** (formato `[{{PREFIX}}-<MOD>-<NNN>] tipo: descrição`, tipos fechados `feat|fix|refactor|perf|test|docs|chore|ci`, descrição 5–72 chars, sem trailers de atribuição de IA), observabilidade (logger estruturado em stdout + request-id, proibido logar PII/segredo).

### 4.9 `specs/features/_index.md`
Status board vazio (tabela `ID | Feature | Spec | Design | Tasks | Status`) + instrução de preenchimento ao criar cada feature.

---

## §5 — Convenções transversais (devem aparecer em todos os arquivos gerados)

- **ID de spec/task:** `{{PREFIX}}-<MOD>-<NNN>`, `MOD ∈ {{MODULES}}`, `NNN` = número da pasta da feature (3 dígitos). Ex.: `{{PREFIX}}-INFRA-001`.
- **Código novo:** header `@spec: {{PREFIX}}-<MOD>-<NNN>` (comentário no topo do arquivo — sintaxe da linguagem: `/** @spec: … */`, `# @spec: …`, `// @spec: …`).
- **Commit:** `[{{PREFIX}}-<MOD>-<NNN>] tipo: descrição curta` — validado por regex no CI. Tipos: `feat|fix|refactor|perf|test|docs|chore|ci`. Descrição 5–72 caracteres. Sem atribuição de IA.
- **Lifecycle:** `draft → ready → in-progress → in-review → done` (ou `superseded`).
- **Frontmatter YAML obrigatório** em todo `.md` dentro de `specs/`.
- **DoD universal:** `{{VERIFY_CMD}}` verde, sem logging proibido (`console.log`/`print` solto/`println!` de debug), sem segredo/PII em log, `tasks.md` e `HANDOFF.md` atualizados.
- **Git flow:** `main` sempre deployável; trabalho em branch curta de feature via PR; commits conforme acima.

---

## §6 — Tabela de adaptação por stack (use para preencher o `CONTEXTO DA STACK`)

> Os exemplos da origem (Toca Fina) são **Node/TypeScript/Next**. Abaixo o mapeamento para as stacks-alvo. Para stack não listada, extrapole o mesmo padrão.

| Concern | Node/TS (Next.js ou lib) | Python | Rust | Go |
|---|---|---|---|---|
| Instalar | `bun install --frozen-lockfile` (ou `npm ci`/`pnpm i --frozen-lockfile`) | `uv sync --frozen` (ou `pip install -r`) | `cargo fetch`/`cargo build --locked` | `go mod download` |
| Lint | `eslint . --max-warnings=0` | `ruff check --no-fix` | `cargo clippy --all-targets -- -D warnings` | `golangci-lint run` |
| Format | `prettier --check .` | `ruff format --check .` | `cargo fmt --check` | `gofmt -l .` |
| Typecheck | `tsc --noEmit` (strict) | `mypy .` / `pyright` | (o compilador cobre) | `go vet ./...` |
| Testes | `vitest run` | `pytest -q` | `cargo test` | `go test ./...` |
| Build | `next build` / `tsup`/`tsc -b` | `uv build`/`python -m build` (ou N/A) | `cargo build --release` | `go build ./...` |
| **Verify (gate único)** | `lint && typecheck && test && build` | `lint && format-check && typecheck && test` | `fmt --check && clippy && test && build` | `lint && vet && test && build` |
| Imagem build | `oven/bun:1-alpine` | `python:3.12-slim` (ou `ghcr.io/astral-sh/uv:python3.12-bookworm`) | `rust:1.80-slim` → runtime `debian:bookworm-slim` (ou `scratch`/`distroless`) | `golang:1.22-alpine` → `gcr.io/distroless/static` |
| Imagem runtime | `node:20-alpine` | `python:3.12-slim` | `debian:bookworm-slim` / `distroless` | `distroless/static` |
| Usuário não-root | `adduser ... ; USER nextjs` | `adduser --system app ; USER app` | `adduser --system app ; USER app` | `USER nonroot:nonroot` (distroless) |
| Healthcheck | `wget -qO- http://127.0.0.1:3000/api/health` | `python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')"` (ou `curl -f`) | `curl -f http://127.0.0.1:8080/healthz` | `wget -qO-`/`curl -f` |
| Fronteira "lógica vs borda" | `src/server/**` vs `src/app/api/**` (fino) vs UI | `app/domain/**` (ou `src/<pkg>/**`) vs `app/api/**` (fino) vs UI | `src/domain/**`+`src/app/**` vs `src/http/**` | `internal/<dominio>/**` vs `cmd/`+`internal/http/**` |
| Enforce da fronteira | ESLint `no-restricted-imports` | `ruff`/`import-linter` | `cargo-deny`/lint por crate | `.golangci.yml` `depguard` |
| Logger estruturado | Pino | `structlog` | `tracing` | `slog`/`zerolog` |
| Config/env | `config/env.ts` lazy+Zod | `pydantic-settings` | `envy`/`config`+serde | `envconfig` |
| Validação de entrada | Zod | Pydantic | `serde`+`validator` | `go-playground/validator` |
| Arquivos proibidos no bundle cliente | `NEXT_PUBLIC_*` / `process.env` em client | envs `VITE_*`/`NEXT_PUBLIC_*` em código de cliente | N/A | N/A |

**Regras de adaptação:**
- O conceito "Route Handler fino" vira "controller/handler fino" — a lógica mora na camada de domínio/serviço, a borda só recebe, valida e delega.
- O conceito "não usar `as MeuTipo` em `req.json()`" generaliza para "não confiar em dados externos sem validação de schema na borda".
- "Sem `SELECT *`" generaliza para "projeção explícita de campos em consultas/listas; paginação keyset em listas extensas".
- "LGPD/`allow_pii`" generaliza para "trava de dados sensíveis/PII no servidor (mascaramento antes da serialização), nunca só na UI".
- Os exemplos de healthcheck/porta padrão (`{{APP_PORT}}`, `{{HEALTH_PATH}}`) devem ser reais da stack e bater com o `Dockerfile` e o CI.

---

## §7 — Guardrails de autonomia (reproduzir no `AGENTS.md` e no `specs/06-quality/estrategia.md`)

**Autônomo (fazer sem perguntar):** ler `specs/` e migrations/schema; criar/editar código de uma task aprovada em branch de feature; rodar `{{VERIFY_CMD}}`; atualizar `tasks.md` e `HANDOFF.md`.
**Sempre pedir aprovação humana antes de:** alterar migration já aplicada em produção; modificar `00-constitution.md` ou ADRs; adicionar dependência pesada nova; executar deploy; destruir/resetar banco; qualquer ação irreversível, visível a terceiros ou destrutiva (push forçado, PR, mensagens externas, apagar arquivos/branches).

---

## §8 — Dockerfile e compose (genéricos, multi-stage)

### 8.1 `Dockerfile` — 3 estágios (adapte imagens pela §6)
1. `deps` (`{{BUILD_IMAGE}}`): copiar só os manifestos+lockfile; rodar `{{INSTALL_CMD}}`.
2. `builder` (`{{BUILD_IMAGE}}`): copiar deps + código; rodar `{{BUILD_CMD}}`.
3. `runner` (`{{RUNTIME_IMAGE}}`): `NODE_ENV`/`APP_ENV=production`, `PORT={{APP_PORT}}`, `HOSTNAME=0.0.0.0`; criar usuário/grupo de sistema não-root (UID/GID 1001); copiar **apenas** os artefatos de build (não o código-fonte nem dev-deps); `chown` para o usuário; `USER` não-root; `EXPOSE {{APP_PORT}}`; `HEALTHCHECK` (--interval=30s --timeout=10s --start-period=15s --retries=3) consultando `http://127.0.0.1:{{APP_PORT}}{{HEALTH_PATH}}`; `CMD` de produção. Para Rust/Go, o estágio `runner` pode ser `distroless`/`scratch` com o binário estático.
- **Segredo nunca entra no build** (env via runtime; nada de `COPY .env`). Nada de `.env`, `.git`, `.venv`/`node_modules`, `specs/`, docs, testes na imagem final.
- Verifique que o endpoint `{{HEALTH_PATH}}` é leve, público e retorna 200 (saudável) / 503 (degradado).

### 8.2 `.dockerignore`
Excluir: `.git`, `.env*` (exceto `.env.example`), `node_modules`/`.venv`/`target`/`dist` (conforme stack), `specs`, `docs`, `*.md` não essenciais, artefatos de teste/coverage.

### 8.3 `docker-compose.yml`
Serviço `app` (`build: .`, `container_name`, `restart: unless-stopped`, `env_file: .env`, `ports: "{{APP_PORT}}:{{APP_PORT}}"`, `healthcheck` igual ao Dockerfile) + serviço de banco local se o projeto usar (ex.: `postgres:16` com volume + healthcheck + aplicação do schema inicial). Deixe o banco comentado/opcional se o projeto não tiver banco.

---

## §9 — GitHub Actions (`.github/workflows/ci.yml`)

Use `templates/.github/workflows/ci.yml`. Estrutura **obrigatória** — 3 jobs:

1. **`commit-lint`** (só em `pull_request`): `checkout` com `fetch-depth: 0`; inspeciona `git log --format="%s" BASE..HEAD`; cada mensagem deve casar com
   ```regex
   ^\[{{PREFIX}}-(MOD1|MOD2|...)-[0-9]{3}\] (feat|fix|refactor|perf|test|docs|chore|ci): .{5,72}$
   ```
   onde `MOD1|MOD2|...` é exatamente `{{MODULES}}` (inclua o prefixo de constituição se existir, ex.: `{{PREFIX}}-CONSTITUTION`). Falha com mensagem clara e `exit 1` se algum commit não casar. **Rejeita trailers de atribuição de IA.**
2. **`quality`** (push e PR na `main`): `checkout` → setup do toolchain da stack (ex.: `oven-sh/setup-bun@v2`; `astral-sh/setup-uv`; `dtolnay/rust-toolchain`; `actions/setup-go`) → `{{INSTALL_CMD}}` → **passos separados** para `lint`, `typecheck` (se houver), `test`, `build` (cada um usando o comando real do `CONTEXTO DA STACK`).
3. **`docker`** (`push` na `main`, `needs: quality`, `permissions: {contents: read, packages: write}`): login em `{{REGISTRY}}` (`docker/login-action@v3`) com `GITHUB_TOKEN`; metadados/tags (`docker/metadata-action@v5`: `type=sha,prefix=,format=short` + `type=raw,value=latest`); build & push (`docker/build-push-action@v6`, `push: true`, `cache-from: type=gha`, `cache-to: type=gha,mode=max`).

**Condições essenciais:** `main` sempre deployável; CI em `push` e `pull_request` para `main`; `docker` só após `quality` verde.

---

## §10 — Processo de geração (ordem exata)

1. Rodar o levantamento da **§1**; emitir o bloco `CONTEXTO DA STACK`.
2. Copiar `templates/CLAUDE.md` → `CLAUDE.md`.
3. Copiar/adaptar `templates/AGENTS.md` → `AGENTS.md` (substituir placeholders + regras de **§2/§5/§6/§7**; manter < 100 linhas; ajustar caminhos reais).
4. Copiar `templates/HANDOFF.md` → `HANDOFF.md` preenchido com o estado inicial (fase = bootstrap, próximos passos = primeiro backlog).
5. Criar `specs/` inteira a partir de `templates/specs/**`; preencher `00-constitution.md` e `_index.md` com a stack e módulos; deixar docs `01`–`06` como rascunhos com TODO; manter `_templates` e `features/_index.md` vazios.
6. Copiar/adaptar `scripts/new-spec.mjs` (prefixo+módulos); se não houver Node, reescrever na stack do projeto.
7. Gerar `Dockerfile`, `.dockerignore`, `docker-compose.yml` (imagens/comandos pela §6/§8) e garantir `.gitignore`/`.editorconfig`.
8. Gerar `.github/workflows/ci.yml` com o regex de commit-lint preenchido com `{{PREFIX}}` e `{{MODULES}}`.
9. Garantir/ajustar configs de qualidade da stack (lint strict, typecheck strict, test) — **não sobrescrever** configs existentes; reconciliar.
10. Criar o endpoint/stub de healthcheck (`{{HEALTH_PATH}}`) mínimo, se a stack permitir, para o `Dockerfile`/CI ficarem coerentes (use como primeiro golden example) — se isso exigir framework/runtime ainda inexistente, apenas registre como próximo passo no `HANDOFF.md` em vez de instalar dependência (peça aprovação na §7).
11. **Rodar `{{VERIFY_CMD}}`** (ou, se a stack ainda não existe, documentar exatamente o que falta rodar) e reportar o resultado honesto.
12. Atualizar `HANDOFF.md` e emitir o **relatório final** (§12).

---

## §11 — Anti-padrões (proibido no harness gerado)

- Duplicar regras entre `CLAUDE.md` e `AGENTS.md` (o primeiro só aponta).
- `AGENTS.md` gigante (> 100 linhas) — regra detalhada vai para `specs/` (Progressive Disclosure).
- Inventar regra de negócio / schema / endpoint no harness genérico (use `TODO`/"preencher com dono do produto").
- Sobrescrever CI/Dockerfile/configs/README existentes sem reconciliar e reportar.
- Commit-lint com regex divergente de `{{PREFIX}}`/`{{MODULES}}` ou sem descrição 5–72.
- Dockerfile com segredos no build, rodando como root, copiando o repo inteiro para o runner, ou sem healthcheck.
- `verify` que não inclui todos os gates (lint+typecheck+test+build) ou CI com passos ausentes.
- Placeholders `{{...}}` não substituídos, links para arquivos inexistentes.
- Logging proibido (`console.log`/debug print) ou segredo/PII em logs nos arquivos gerados.
- Assumir que uma stack-node vale para Python/Rust — usar a §6.

---

## §12 — Checklist de aceite do bootstrap (o agente reporta isto no fim)

Responda honestamente ✅/⚠️/❌ por item, com o caminho do arquivo e qualquer adaptação feita:

- [ ] `CONTEXTO DA STACK` completo e coerente com o repo real.
- [ ] `CLAUDE.md` = ponteiro mínimo para `AGENTS.md` + `00-constitution.md` + `HANDOFF.md`.
- [ ] `AGENTS.md` < 100 linhas, com: Projeto, Fluxo SDD, Comandos reais, Regras Invioláveis (8), Guardrails, Mapa de Leitura, Golden Examples (ou TODO marcado).
- [ ] `HANDOFF.md` preenchido com estado inicial.
- [ ] `specs/00-constitution.md`, `_index.md`, `features/_index.md` e docs `01`–`06` criados; `_templates/` com 5 modelos; placeholders resolvidos.
- [ ] `scripts/new-spec.mjs` (ou equivalente na stack) com prefixo e módulos corretos; testado com uma spec-dummy removida depois, OU documentado como rodar.
- [ ] `Dockerfile` multi-stage, non-root, healthcheck; `.dockerignore`; `docker-compose.yml`.
- [ ] `.github/workflows/ci.yml` com os 3 jobs e regex de commit-lint preenchido com os módulos reais.
- [ ] Configs de lint/typecheck/test presentes (criadas ou reconciliadas) e `verify` definido.
- [ ] `{{VERIFY_CMD}}` executado (ou lacuna documentada honestamente).
- [ ] Nenhum placeholder `{{...}}` remanescente; nenhum link quebrado.
- [ ] Nenhuma regra de negócio inventada (apenas TODOs rotulados).
- [ ] Lista de arquivos criados / adaptados / omitidos (com motivo) e próximos passos sugeridos no `HANDOFF.md`.

---

## §13 — Exemplo de saída esperada (resumo do que o agente deve anunciar ao fim)

> "Harness instalado para **{{PROJECT_NAME}}** ({{LANGUAGE}}/{{FRAMEWORK}}, módulos `{{MODULES}}`). Criados: `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`, `specs/**` (14 arquivos), `scripts/new-spec.mjs`, `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `.github/workflows/ci.yml`. Adaptações: <...>. Gate `{{VERIFY_CMD}}`: ✅ verde / ⚠️ pendente (motivo). Próximo passo: fechar `specs/features/_index.md` da Fase 1 e gerar a primeira tríade com `{{NEW_SPEC_CMD}}`."

---

*Fim do meta-prompt. Este arquivo é agnóstico de stack por construção: todo acoplamento vive na tabela da §6 e nos placeholders da §1.*
