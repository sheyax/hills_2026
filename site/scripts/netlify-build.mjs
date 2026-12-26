#!/usr/bin/env node
// One build command for both Netlify sites: PREVIEW=true builds the SSR
// preview source tree, otherwise the fully static production site.
import { spawnSync } from "node:child_process";

const script = process.env.PREVIEW === "true" ? "build:preview" : "build";
const result = spawnSync("npm", ["run", script], {
  stdio: "inherit",
  shell: process.platform === "win32",
});
process.exit(result.status ?? 1);
