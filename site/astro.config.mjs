import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";

const preview = process.env.PREVIEW === "true";

export default defineConfig({
  output: preview ? "server" : "static",
  adapter: preview ? netlify() : undefined,
  srcDir: preview ? ".preview-src" : "src",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  build: { format: "directory" },
});
