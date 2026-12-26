import { createClient, type SanityClient } from "@sanity/client";

const projectId = process.env.SANITY_PROJECT_ID ?? "";
const dataset = process.env.SANITY_DATASET ?? "production";
const apiVersion = process.env.SANITY_API_VERSION ?? "2026-01-01";

export const isPreview = process.env.PREVIEW === "true";
const previewToken = process.env.SANITY_READ_TOKEN;
const previewSecret = process.env.SANITY_PREVIEW_SECRET;

if (!projectId) {
  throw new Error(
    "SANITY_PROJECT_ID is not set. Add it to the environment before building.",
  );
}

const clients = new Map<boolean, SanityClient>();
const clientFor = (drafts: boolean): SanityClient => {
  const existing = clients.get(drafts);
  if (existing) return existing;
  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !drafts,
    token: drafts ? previewToken : undefined,
    perspective: drafts ? "drafts" : "published",
  });
  clients.set(drafts, client);
  return client;
};

export const hasDraftAccess = (request: Request): boolean => {
  if (!isPreview || !previewToken || !previewSecret) return false;
  const cookie = request.headers.get("cookie") ?? "";
  const match = /(?:^|;\s*)hillsview_preview=([^;]+)/.exec(cookie);
  return match?.[1] === previewSecret;
};

export const contentClient = (request: Request): SanityClient =>
  clientFor(hasDraftAccess(request));

export const publishedClient = (): SanityClient => clientFor(false);
