#!/usr/bin/env node
// One-off, idempotent: put a highlighted room list on the home page and mark
// existing rooms as highlighted. Safe to re-run.
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";

const envFile = new URL("../.env", import.meta.url);
for (const line of readFileSync(envFile, "utf8").split("\n")) {
  const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
}

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET ?? "production",
  token: process.env.SANITY_WRITE_TOKEN,
  apiVersion: process.env.SANITY_API_VERSION ?? "2026-01-01",
  useCdn: false,
});

const home = await client.getDocument("page-home");
if (!home) {
  console.error("page-home not found");
  process.exit(1);
}

const sections = [...(home.sections ?? [])];
const roomSection = {
  _key: "home-room-list",
  _type: "roomList",
  heading: "Rooms",
  intro:
    "A few of the rooms at Hillsview. Ask about the rest, availability and your dates when you enquire.",
  featuredOnly: true,
  limit: 3,
  hidden: false,
};

const textIndex = sections.findIndex(
  (section) => section._type === "textImage" && section.heading === "Rooms",
);
const listIndex = sections.findIndex((section) => section._type === "roomList");

if (listIndex === -1 && textIndex !== -1) {
  sections[textIndex] = roomSection;
} else if (listIndex === -1) {
  sections.splice(2, 0, roomSection);
} else {
  sections[listIndex] = { ...sections[listIndex], featuredOnly: true, limit: 3 };
}

await client.patch("page-home").set({ sections }).commit();

const unpublishedRooms = await client.fetch(`*[_type == "room" && featured == null]._id`);
for (const id of unpublishedRooms) {
  await client.patch(id).set({ featured: true }).commit();
}

console.log(
  `home page updated; highlighted flag set on ${unpublishedRooms.length} room(s)`,
);
