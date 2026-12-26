#!/usr/bin/env node
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "site/dist");

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
};

const exists = async (target) => {
  try {
    const info = await stat(target);
    if (info.isFile()) return true;
    if (info.isDirectory()) return (await stat(path.join(target, "index.html"))).isFile();
    return false;
  } catch {
    return false;
  }
};

const files = (await walk(root)).filter((file) => file.endsWith(".html"));
const broken = new Map();
const hrefPattern = /(?:href|src)="([^"]+)"/g;

for (const file of files) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(hrefPattern)) {
    const raw = match[1];
    if (!raw) continue;
    if (/^(?:[a-z]+:|\/\/|#)/i.test(raw)) continue;
    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) continue;
    const target = clean.startsWith("/")
      ? path.join(root, clean)
      : path.resolve(path.dirname(file), clean);
    const resolved = clean.endsWith("/") ? target : target;
    if (!(await exists(resolved))) {
      const page = path.relative(root, file).replaceAll("\\", "/");
      const list = broken.get(raw) ?? new Set();
      list.add(page);
      broken.set(raw, list);
    }
  }
}

if (broken.size === 0) {
  console.log(`link check: ${files.length} pages, 0 broken internal links`);
} else {
  console.error(`link check: ${broken.size} broken target(s)`);
  for (const [href, pages] of [...broken].sort()) {
    console.error(`  ${href}`);
    for (const page of [...pages].slice(0, 5)) console.error(`    from ${page}`);
  }
  process.exitCode = 1;
}
