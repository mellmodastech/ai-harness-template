#!/usr/bin/env node
/**
 * Gerador de tríade SDD (spec.md, design.md, tasks.md) — template genérico.
 * Uso: node scripts/new-spec.mjs <slug> "<Título>" <MOD>
 * Exemplo: node scripts/new-spec.mjs auth-api "API de autenticação" API
 *
 * Ajuste PREFIX e MODULES para o projeto antes de usar.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const PREFIX = "{{PREFIX}}";
const MODULES = ["INFRA", "ARCH", "API", "DATA", "WEB", "AUTH"]; // ajustar ao projeto

const [, , slug, title, rawMod] = process.argv;
if (!slug || !title || !rawMod) {
  console.error('Uso: node scripts/new-spec.mjs <slug> "<Título>" <MOD>');
  process.exit(1);
}

const mod = rawMod.toUpperCase();
if (!MODULES.includes(mod)) {
  console.error(`Módulo inválido: ${mod}. Use um de: ${MODULES.join(", ")}`);
  process.exit(1);
}

const featuresDir = path.resolve("specs/features");
const templatesDir = path.resolve("specs/_templates");

const existing = fs
  .readdirSync(featuresDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^\d{3}-/.test(d.name))
  .map((d) => parseInt(d.name.slice(0, 3), 10));

const nextNum = String((existing.length ? Math.max(...existing) : 0) + 1).padStart(3, "0");
const folderName = `${nextNum}-${slug}`;
const targetDir = path.join(featuresDir, folderName);
fs.mkdirSync(targetDir, { recursive: true });

let author = "{{OWNER_NAME}} <{{OWNER_EMAIL}}>";
try {
  const name = execSync("git config user.name", { encoding: "utf-8" }).trim();
  const email = execSync("git config user.email", { encoding: "utf-8" }).trim();
  if (name && email) author = `${name} <${email}>`;
} catch {
  // usa fallback do topo
}

const date = new Date().toISOString().slice(0, 10);
const id = `${PREFIX}-${mod}-${nextNum}`;

for (const file of ["spec.md", "design.md", "tasks.md"]) {
  const tpl = fs.readFileSync(path.join(templatesDir, file), "utf-8");
  const rendered = tpl
    .replaceAll("{{ID}}", id)
    .replaceAll("{{TITLE}}", title)
    .replaceAll("{{MODULE}}", mod.toLowerCase())
    .replaceAll("{{AUTHOR}}", author)
    .replaceAll("{{DATE}}", date)
    .replaceAll("{{VERIFY_CMD}}", process.env.VERIFY_CMD ?? "verify");
  fs.writeFileSync(path.join(targetDir, file), rendered, "utf-8");
}

console.log(`Criado: specs/features/${folderName}/ (${id})`);
