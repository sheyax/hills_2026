#!/usr/bin/env node
// Fails when the built site contains an unapproved claim, a form, or a page
// without noindex.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "site/dist");

const banned = [
  ["lagoon", /\blagoon\b/i],
  ["beach", /\bbeach\b/i],
  ["overwater", /\boverwater\b/i],
  ["resort", /\bresort\b/i],
  ["Lekki", /\blekki\b/i],
  ["Lagos", /\blagos\b/i],
  ["day pass", /day\s*pass/i],
  ["ten rooms", /ten rooms/i],
  ["breakfast", /breakfast/i],
  ["placeholder email", /\.example\b/i],
  ["placeholder phone", /\+234\s*000/],
  ["naira symbol", /₦/],
  ["opened 2024", /opened\s+2024/i],
];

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

const files = (await walk(root)).filter(
  (file) =>
    file.endsWith(".html") ||
    file.endsWith(".css") ||
    file.endsWith(".js") ||
    file.endsWith(".txt"),
);
const problems = [];

for (const file of files) {
  const rel = path.relative(root, file).replaceAll("\\", "/");
  const text = await readFile(file, "utf8");
  const lower = text.toLowerCase();

  for (const [label, pattern] of banned) {
    if (pattern.test(text)) problems.push(`${rel}: contains "${label}"`);
  }

  if (file.endsWith(".html")) {
    if (!/<meta name="robots" content="noindex/i.test(text))
      problems.push(`${rel}: missing noindex robots meta`);
    if (/<form\b/i.test(text)) problems.push(`${rel}: contains a form`);
    if (/<input\b/i.test(lower)) problems.push(`${rel}: contains an input`);

    const external = [...text.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
    for (const url of external) {
      if (!/^https:\/\/(www\.)?(instagram\.com|facebook\.com)\//i.test(url))
        problems.push(`${rel}: unapproved external link ${url}`);
    }
  }
}

if (problems.length === 0) {
  console.log(`fact check: ${files.length} built files, no unapproved claims and no forms; every page is noindex`);
} else {
  console.error(`fact check: ${problems.length} problem(s)`);
  for (const problem of problems.slice(0, 40)) console.error(`  ${problem}`);
  process.exitCode = 1;
}
