---
id: "{{PREFIX}}-SECURITY-HARDENING"
title: "Segurança & LGPD — {{PROJECT_NAME}}"
type: doc
status: draft
module: _global
author: "{{OWNER_NAME}} <{{OWNER_EMAIL}}>"
created: "{{DATE}}"
updated: "{{DATE}}"
sources: []
supersedes: null
---

# Segurança & LGPD

## Autenticação e autorização
TODO: mecanismo (API key/sessão) + escopos. Tudo checado no servidor.

## Segredos e env
- Segredos vivem apenas em `env` de runtime/config do servidor; nunca no bundle cliente, nunca no build Docker, nunca em log.
- Validar env por schema na inicialização (lazy).

## PII / LGPD
- Trava de dados sensíveis **no servidor/banco** (mascarar antes de serializar); nunca só esconder na UI.
- Nada de cache compartilhado para PII/dados financeiros.
- Logs estruturados sem PII/segredo.

## Headers e superfície HTTP
TODO: headers de segurança, rate limiting, `cache-control` para rotas autenticadas.

## Checklist de revisão
- [ ] Entrada externa validada por schema
- [ ] Sem segredo/PII em log
- [ ] Sem variável de ambiente exposta ao cliente
