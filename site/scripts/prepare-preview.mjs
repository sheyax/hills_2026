#!/usr/bin/env node
// Build the SSR preview source tree: the same components and pages as the
// static site, plus the preview API routes, without touching site/src.
import { cp, rm } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "src");
const target = path.join(root, ".preview-src");

await rm(target, { recursive: true, force: true });
await cp(source, target, { recursive: true });
await cp(
  path.join(root, "src", "preview-api"),
  path.join(target, "pages", "api", "preview"),
  { recursive: true },
);

console.log("prepared .preview-src");
