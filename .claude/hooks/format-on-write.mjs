#!/usr/bin/env node
// PostToolUse hook: formats/lints files that Write or Edit just touched.
// Reads the hook payload from stdin, runs Prettier (and ESLint --fix for
// JS/TS files) on tool_input.file_path. Never blocks the tool call: any
// failure is reported on stderr but the hook still exits 0.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const PRETTIER_EXTS = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".json",
  ".css",
  ".md",
  ".mdx",
  ".html",
  ".yml",
  ".yaml",
]);
const ESLINT_EXTS = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"]);

function readStdin() {
  const chunks = [];
  return new Promise((resolve) => {
    process.stdin.on("data", (c) => chunks.push(c));
    process.stdin.on("end", () =>
      resolve(Buffer.concat(chunks).toString("utf8"))
    );
  });
}

const raw = await readStdin();

let payload;
try {
  payload = JSON.parse(raw);
} catch {
  process.exit(0);
}

const toolName = payload.tool_name;
if (toolName !== "Write" && toolName !== "Edit") {
  process.exit(0);
}

const filePath = payload.tool_input?.file_path;
if (!filePath || !existsSync(filePath)) {
  process.exit(0);
}

const ext = path.extname(filePath).toLowerCase();
const cwd = process.cwd();
const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";
const isWin = process.platform === "win32";

if (PRETTIER_EXTS.has(ext)) {
  try {
    execFileSync(npxCmd, ["prettier", "--write", filePath], {
      cwd,
      stdio: "pipe",
      shell: isWin,
    });
  } catch (err) {
    process.stderr.write(
      `[format-on-write] prettier failed for ${filePath}: ${err.message}\n`
    );
  }
}

if (ESLINT_EXTS.has(ext)) {
  try {
    execFileSync(npxCmd, ["eslint", "--fix", filePath], {
      cwd,
      stdio: "pipe",
      shell: isWin,
    });
  } catch (err) {
    process.stderr.write(
      `[format-on-write] eslint failed for ${filePath}: ${err.message}\n`
    );
  }
}

process.exit(0);
