import { defineField, defineType } from "sanity";
import { bodyField, photoField } from "./shared";

export const room = defineType({
  name: "room",
  title: "Room",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Room name",
      type: "string",
      validation: (Rule) => Rule.required().error("Give the room a name."),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: "The last part of the room's web address. Use lowercase words with hyphens.",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) =>
        Rule.required().custom((slug) =>
          slug?.current && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : "Use lowercase letters and hyphens, for example beachfront-room.",
        ),
    }),
    bodyField,
    defineField({
      name: "priceNgn",
      title: "Nightly price (naira)",
      type: "number",
      description: "Whole naira only. Leave empty to show \"Contact us for rates\".",
      validation: (Rule) =>
        Rule.integer().positive().error("Enter a whole naira amount greater than zero."),
    }),
    defineField({
      name: "sleeps",
      title: "Sleeps how many guests?",
      type: "number",
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({ name: "beds", title: "Beds", type: "string" }),
    defineField({
      name: "sizeM2",
      title: "Size (m²)",
      type: "number",
      validation: (Rule) => Rule.positive(),
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [{ type: "string" }],
      description: "One feature per line, for example \"Balcony\" or \"Air conditioning\".",
    }),
    photoField,
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 10,
    }),
    defineField({
      name: "featured",
      title: "Highlight on the home page",
      type: "boolean",
      description:
        "Highlighted rooms can appear in the home page room list. Up to three are shown.",
      initialValue: true,
    }),
    defineField({
      name: "hidden",
      title: "Hide from the site",
      type: "boolean",
      description:
        "The usual choice instead of deleting. Hidden rooms disappear from every list, link and page.",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Order",
      name: "order",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", media: "photos.0", price: "priceNgn", hidden: "hidden" },
    prepare: ({ title, media, price, hidden }) => ({
      title,
      subtitle: `${price ? `₦${price}` : "Contact us for rates"}${hidden ? " · hidden" : ""}`,
      media,
    }),
  },
});
