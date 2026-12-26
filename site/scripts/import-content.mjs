#!/usr/bin/env node
// Import the approved starting content into Sanity.
// Uses only facts with Publish = yes in hillsview-info.md.
// Safe to re-run: existing documents are never overwritten.
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";

const envFile = new URL("../.env", import.meta.url);
try {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
  }
} catch {
  // .env is optional
}

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET ?? "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN (editor token) before running this import.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: process.env.SANITY_API_VERSION ?? "2026-01-01",
  useCdn: false,
});

const F = {
  name: "Hillsview Apartment",
  area: "Katampe, Abuja, Nigeria",
  setting: "by Katampe Hill",
  instagram: "https://www.instagram.com/hillsviewapartment/",
  facebook: "https://www.facebook.com/hillsviewapartment/",
};

const body = (...paragraphs) =>
  paragraphs.map((text, index) => ({
    _type: "block",
    _key: `seed-${index}`,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `seed-span-${index}`, text, marks: [] }],
  }));

const documents = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    businessName: F.name,
    area: F.area,
    setting: F.setting,
    instagram: F.instagram,
    facebook: F.facebook,
  },
  {
    _id: "announcement",
    _type: "announcement",
    text: "",
  },
  {
    _id: "page-home",
    _type: "page",
    title: "Home",
    sections: [
      {
        _key: "home-hero",
        _type: "hero",
        heading: F.name,
        subheading: `An apartment hotel ${F.setting} in Abuja.`,
      },
      {
        _key: "home-where",
        _type: "textImage",
        heading: "Katampe, Abuja",
        body: body(`${F.name} is in ${F.area}, ${F.setting}.`),
      },
      {
        _key: "home-room-list",
        _type: "roomList",
        heading: "Rooms",
        intro:
          "A few of the rooms at Hillsview. Ask about the rest, availability and your dates when you enquire.",
        featuredOnly: true,
        limit: 3,
      },
      {
        _key: "home-contact",
        _type: "contact",
        heading: "Enquire",
        body: body("Instagram and Facebook are the confirmed contact channels."),
      },
    ],
  },
  {
    _id: "page-contact",
    _type: "page",
    title: "Contact",
    sections: [
      {
        _key: "contact-hero",
        _type: "hero",
        heading: "Enquire",
        subheading: "Instagram and Facebook are the confirmed contact channels.",
      },
      {
        _key: "contact-details",
        _type: "contact",
        heading: "Contact details",
      },
    ],
  },
  {
    _id: "page-rooms",
    _type: "page",
    title: "Rooms",
    slug: { _type: "slug", current: "rooms" },
    showInMenu: true,
    menuOrder: 10,
    sections: [
      {
        _key: "rooms-hero",
        _type: "hero",
        heading: "Rooms",
        subheading: "Ask about room types, capacity and rates.",
      },
      {
        _key: "rooms-list",
        _type: "roomList",
        heading: "Rooms",
        intro: "Room types, capacity and rates are answered by enquiry.",
      },
      {
        _key: "rooms-contact",
        _type: "contact",
        heading: "Room enquiries",
      },
    ],
  },
  {
    _id: "page-location",
    _type: "page",
    title: "Location",
    slug: { _type: "slug", current: "location" },
    showInMenu: true,
    menuOrder: 20,
    sections: [
      {
        _key: "location-hero",
        _type: "hero",
        heading: "Location",
        subheading: `${F.name} is in ${F.area}, ${F.setting}.`,
      },
      {
        _key: "location-body",
        _type: "location",
        heading: "Katampe, Abuja",
        body: body(`The apartment is in ${F.area}, ${F.setting}.`),
      },
    ],
  },
];

let created = 0;
let skipped = 0;
for (const document of documents) {
  const existing = await client.getDocument(document._id).catch(() => null);
  if (existing) {
    skipped += 1;
    console.log(`skip  ${document._type} ${document._id} (already exists)`);
    continue;
  }
  await client.createIfNotExists(document);
  created += 1;
  console.log(`create ${document._type} ${document._id}`);
}

console.log(`\nDone: ${created} created, ${skipped} already present.`);
console.log("No rooms, amenities, prices or contact numbers were imported.");
