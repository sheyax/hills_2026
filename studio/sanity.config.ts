import { defineConfig, type PluginOptions } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";
import { guardedDelete } from "./actions/guardedDelete";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "";
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";
const previewBase = process.env.SANITY_STUDIO_PREVIEW_URL ?? "";
const previewSecret = process.env.SANITY_STUDIO_PREVIEW_SECRET ?? "";

const plugins: PluginOptions[] = [structureTool({ structure })];
if (previewBase) {
  plugins.push(
    presentationTool({
      previewUrl: {
        initial: previewBase,
        previewMode: {
          enable: `${previewBase}/api/preview/enable/?secret=${encodeURIComponent(previewSecret)}`,
          disable: `${previewBase}/api/preview/disable`,
        },
      },
    }),
  );
}

const fixedDocuments = [
  "page-home",
  "page-contact",
  "siteSettings",
  "announcement",
];

export default defineConfig({
  name: "hillsview",
  title: "Hillsview Apartment",
  projectId,
  dataset,
  plugins,
  schema: { types: schemaTypes },
  document: {
    actions: (previous, context) => {
      const documentId = context.documentId ?? "";
      const schemaType = context.schemaType ?? "";
      if (fixedDocuments.includes(documentId)) {
        return previous.filter(
          ({ action }) => !["delete", "unpublish", "duplicate"].includes(action ?? ""),
        );
      }
      if (["page", "room", "amenity", "nearbyPlace"].includes(schemaType)) {
        return [
          ...previous.filter(({ action }) => action !== "delete"),
          guardedDelete,
        ];
      }
      return previous;
    },
  },
});
