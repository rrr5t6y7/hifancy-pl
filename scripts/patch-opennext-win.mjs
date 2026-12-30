#!/usr/bin/env node

// Workaround for OpenNext Cloudflare on Windows:
// the Turbopack chunk-inlining patch matches ".next/server/chunks/" with forward
// slashes, while Windows `path.join` produces backslashes. Without this fix the
// generated handler has an empty `requireChunk` switch and the deployed Worker
// throws "ChunkLoadError" on every dynamic page.
//
// Runs automatically before `npm run cf:build`. Safe to run multiple times.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = path.join(
  ROOT,
  "node_modules",
  "@opennextjs",
  "cloudflare",
  "dist",
  "cli",
  "build",
  "patches",
  "plugins",
  "turbopack.js",
);

if (process.platform !== "win32") {
  process.exit(0);
}

if (!fs.existsSync(TARGET)) {
  console.warn("[patch-opennext-win] turbopack.js not found, skipping");
  process.exit(0);
}

let code = fs.readFileSync(TARGET, "utf8");
const original = code;

// 1. Normalise traced file paths when collecting inlinable chunks.
const oldCollect =
  "        if (file === \"[turbopack]_runtime.js\") {\n" +
  "            continue;\n" +
  "        }\n" +
  "        if (file.includes(\".next/server/chunks/\")) {";
const newCollect =
  "        const posixFile = file.replace(/\\\\/g, \"/\");\n" +
  "        if (posixFile === \"[turbopack]_runtime.js\") {\n" +
  "            continue;\n" +
  "        }\n" +
  "        if (posixFile.includes(\".next/server/chunks/\")) {";
if (code.includes(oldCollect)) code = code.replace(oldCollect, newCollect);

// 2. Build the require() switch with POSIX keys and properly escaped paths.
const oldKey = "chunk.replace(/.*\\/\\.next\\//, \"\")}\": return require(\"${chunk}\");";
const newKey =
  "chunk.replace(/\\\\/g, \"/\").replace(/.*\\/\\.next\\//, \"\")}\": return require(${JSON.stringify(chunk)});";
if (code.includes(oldKey)) code = code.replace(oldKey, newKey);

// 3. Same normalisation for wasm chunk cases.
const oldWasmRel = "relPath: absPath.replace(/.*\\/\\.next\\//, \"\")";
const newWasmRel = "relPath: absPath.replace(/\\\\/g, \"/\").replace(/.*\\/\\.next\\//, \"\")";
if (code.includes(oldWasmRel)) code = code.replace(oldWasmRel, newWasmRel);
const oldWasmImport = "(await import(\"${absPath}\"))";
const newWasmImport = "(await import(${JSON.stringify(absPath)}))";
if (code.includes(oldWasmImport)) code = code.replace(oldWasmImport, newWasmImport);

if (code === original) {
  if (original.includes("posixFile.includes(\".next/server/chunks/\")")) {
    console.log("[patch-opennext-win] already patched");
  } else {
    console.warn("[patch-opennext-win] patterns did not match; check the installed @opennextjs/cloudflare version");
  }
} else {
  fs.writeFileSync(TARGET, code, "utf8");
  console.log("[patch-opennext-win] patched turbopack chunk inlining for Windows");
}
