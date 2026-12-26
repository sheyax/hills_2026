import { defineField, defineType } from "sanity";
import { webAddressRule } from "./shared";

export const amenity = defineType({
  name: "amenity",
  title: "Amenity",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Amenity name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "note",
      title: "One-line note",
      type: "string",
      description: "Optional. For example: \"Open 7:00–22:00\".",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 10,
    }),
    defineField({
      name: "hidden",
      title: "Hide from the site",
      type: "boolean",
      description: "Hidden amenities disappear from every page and list.",
      initialValue: false,
    }),
  ],
  orderings: [
    { title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", hidden: "hidden" },
    prepare: ({ title, hidden }) => ({ title, subtitle: hidden ? "hidden" : undefined }),
  },
});

export const nearbyPlace = defineType({
  name: "nearbyPlace",
  title: "Nearby place",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Place name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "distance",
      title: "Distance",
      type: "string",
      description: "Optional, for example \"5 km\". Leave empty to hide the distance.",
    }),
    defineField({
      name: "note",
      title: "Note",
      type: "string",
      description: "Optional, for example \"About 15 minutes by car\".",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 10,
    }),
    defineField({
      name: "hidden",
      title: "Hide from the site",
      type: "boolean",
      initialValue: false,
    }),
  ],
  orderings: [
    { title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", distance: "distance", hidden: "hidden" },
    prepare: ({ title, distance, hidden }) => ({
      title,
      subtitle: [distance, hidden ? "hidden" : undefined].filter(Boolean).join(" · ") || undefined,
    }),
  },
});

export const announcement = defineType({
  name: "announcement",
  title: "Announcement bar",
  type: "document",
  fields: [
    defineField({
      name: "text",
      title: "Message",
      type: "string",
      description: "Shown across the top of every page. Leave empty to hide the bar.",
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: "link",
      title: "Link (optional)",
      type: "object",
      fields: [
        defineField({ name: "label", title: "Link text", type: "string" }),
        defineField({
          name: "href",
          title: "Web address",
          type: "string",
          validation: webAddressRule,
        }),
      ],
    }),
    defineField({
      name: "startDate",
      title: "Start date (optional)",
      type: "date",
      description: "The bar is hidden before this date.",
    }),
    defineField({
      name: "endDate",
      title: "End date (optional)",
      type: "date",
      description: "The bar is hidden after this date.",
      validation: (Rule) =>
        Rule.custom((end, context) => {
          const start = (context.document as { startDate?: string } | undefined)?.startDate;
          if (start && end && String(end) < start) {
            return "The end date must be on or after the start date.";
          }
          return true;
        }),
    }),
  ],
  preview: {
    select: { title: "text" },
    prepare: ({ title }) => ({ title: title || "Announcement bar" }),
  },
});
