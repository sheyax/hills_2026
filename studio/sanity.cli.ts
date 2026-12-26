import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  studioHost: process.env.SANITY_STUDIO_HOST ?? undefined,
  deployment: {
    appId: process.env.SANITY_STUDIO_APP_ID ?? "y004w3xcb4b7ra68byjw3adh",
  },
});
