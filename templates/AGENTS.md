# AGENTS.md — {{PROJECT_NAME}}

> Ponto de entrada universal para qualquer agente de IA. **Leia isto primeiro (< 100 linhas)** e carregue os demais arquivos em `specs/` **sob demanda** (Progressive Disclosure).

## Projeto
<!-- 2–4 linhas: o que o projeto é, a stack real ({{LANGUAGE}} / {{FRAMEWORK}}) e o modelo de execução (ex.: 1 container Docker, arquitetura em camadas). -->
{{PROJECT_NAME}} — {{LANGUAGE}} + {{FRAMEWORK}}, rodando em **1 único container Docker** (`{{BUILD_IMAGE}}` no build → `{{RUNTIME_IMAGE}}` no runner), seguindo SDD.

## Fluxo Obrigatório (SDD)
`specs/00-constitution.md` → `HANDOFF.md` → **backlog inteiro da fase fechado (`spec.md` + `design.md` + `tasks.md`)** → código → `{{VERIFY_CMD}}`.
**Sem backlog e spec/task aprovados, não codar.**

## Comandos
```bash
{{INSTALL_CMD}}      # Instalar dependências
{{VERIFY_CMD}}       # Gate único: lint + typecheck + test + build
{{LINT_CMD}}         # Lint (zero warnings)
{{FORMAT_CMD}}       # Formatação check
{{TYPECHECK_CMD}}    # Typecheck strict (se aplicável)
{{TEST_CMD}}         # Testes
{{BUILD_CMD}}        # Build de produção
docker compose up -d # Serviços locais (app/banco)
{{NEW_SPEC_CMD}} <slug> "<Título>" <MOD>   # Nova tríade SDD
```

## Regras Invioláveis
1. **Não inventar schema:** conferir sempre `migrations/` e a documentação de schema antes de escrever query/tipo.
2. **Desacoplamento:** toda lógica de negócio vive na camada de domínio/servidor (zero import de UI); a borda (HTTP/CLI/UI) contém apenas handlers finos.
3. **Integridade de dados de negócio:** <!-- preencher com o dono do produto: regras invioláveis de domínio, ex.: separação de fontes de dados, exclusão de ruído, campos obrigatórios -->
4. **LGPD & Segurança:** auth + escopos + travas de PII checados no servidor; nada de cache compartilhado para PII/R$; sem logging proibido (`console.log`) e sem PII/segredo em log (logger estruturado).
5. **Performance:** projeção explícita de campos (zero `SELECT *`); paginação keyset (`cursor`) em timelines/listas extensas; meta p95 no lookup crítico.
6. **Rastreabilidade:** header `@spec: {{PREFIX}}-<MOD>-<NNN>` no código novo e commit `[{{PREFIX}}-<MOD>-<NNN>] tipo: descrição` (validado por regex no CI, sem atribuição de IA).
7. **Fronteira client/server:** <!-- se houver UI: components/páginas nunca importam da camada de servidor, nunca chamam DB diretamente e nunca leem env; todo dado via API. Sem vars de ambiente expostas no bundle do browser; segredos só em config do servidor. -->
8. **Validação na borda:** toda entrada externa (body/query/path/env) validada por schema na borda; proibido confiar em dados externos sem validação.

## Limites de Autonomia (Guardrails)
- **Autônomo (fazer sem perguntar):** ler `specs/` e migrations, criar/editar código da task aprovada em branch de feature, rodar `{{VERIFY_CMD}}`, atualizar `tasks.md` e `HANDOFF.md`.
- **Sempre pedir aprovação humana antes:** alterar migration já aplicada em produção, modificar `00-constitution.md` ou ADRs, adicionar dependência pesada nova, executar deploy ou destruir/resetar banco; ações irreversíveis ou visíveis a terceiros (push forçado, PR, mensagens externas, apagar arquivos/branches).

## Mapa de Leitura Sob Demanda
- **Estado atual da sessão:** `HANDOFF.md`
- **Constituição completa:** `specs/00-constitution.md`
- **Índice & Status Board:** `specs/_index.md` · `specs/features/_index.md`
- **Arquitetura & ADRs:** `specs/03-architecture/overview.md` · `specs/03-architecture/adr/`
- **Dados/schema:** `specs/04-data/schema.md` · `migrations/`
- **Segurança:** `specs/05-security/hardening.md`
- **Qualidade & padrões de código/commits:** `specs/06-quality/estrategia.md`

## Golden Examples (Padrão Ouro do Código)
<!-- Preencher assim que existirem os primeiros arquivos de referência. Enquanto vazio, criar o healthcheck ({{HEALTH_PATH}}) como primeiro golden example. -->
- <!-- ex.: Handler + Healthcheck: <caminho> -->
- <!-- ex.: Módulo de domínio + validação + trava de segurança: <caminho> -->
