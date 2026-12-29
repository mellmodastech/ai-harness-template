# =============================================================================
# Dockerfile multi-stage genérico (adapte imagens/cmd à stack — ver §6 do PROMPT)
# Exemplo abaixo: Node/Next standalone. Para Python/Rust/Go troque os estágios.
# =============================================================================

# Stage 1: Dependências
FROM {{BUILD_IMAGE}} AS deps
WORKDIR /app

COPY package.json bun.lock* ./
RUN {{INSTALL_CMD}}

# Stage 2: Build
FROM {{BUILD_IMAGE}} AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN {{BUILD_CMD}}

# Stage 3: Runner (usuário não-root + healthcheck)
FROM {{RUNTIME_IMAGE}} AS runner
WORKDIR /app

ENV APP_ENV=production
ENV PORT={{APP_PORT}}
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 app && \
    adduser --system --uid 1001 app

# Copiar apenas os artefatos de build (ajuste os caminhos à stack)
COPY --from=builder --chown=app:app /app/dist ./dist

USER app

EXPOSE {{APP_PORT}}

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:{{APP_PORT}}{{HEALTH_PATH}} || exit 1

CMD ["TODO: comando de produção"]
