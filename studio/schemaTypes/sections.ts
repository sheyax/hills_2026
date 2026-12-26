import { defineField, defineType } from "sanity";
import {
  bodyField,
  hiddenField,
  imageField,
  imageListField,
  webAddressRule,
} from "./shared";

const ctaField = defineField({
  name: "cta",
  title: "Button (optional)",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Button text", type: "string" }),
    defineField({
      name: "href",
      title: "Web address",
      type: "string",
      validation: webAddressRule,
    }),
  ],
});

export const sectionTypes = [
  defineType({
    name: "hero",
    title: "Hero (large opening photo)",
    type: "object",
    fields: [
      defineField({
        name: "heading",
        title: "Main heading",
        type: "string",
        description: "The largest text on the page. Keep it short.",
      }),
      defineField({
        name: "subheading",
        title: "Supporting sentence",
        type: "string",
        description: "One short line under the heading.",
      }),
      imageField,
      ctaField,
      hiddenField,
    ],
    preview: {
      select: { title: "heading", media: "image" },
      prepare: ({ title, media }) => ({ title: title || "Hero", media }),
    },
  }),

  defineType({
    name: "textImage",
    title: "Text and photo",
    type: "object",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      bodyField,
      imageField,
      defineField({
        name: "imagePosition",
        title: "Photo position",
        type: "string",
        options: {
          list: [
            { title: "Left", value: "left" },
            { title: "Right", value: "right" },
          ],
          layout: "radio",
        },
        initialValue: "left",
      }),
      hiddenField,
    ],
    preview: {
      select: { title: "heading", media: "image" },
      prepare: ({ title, media }) => ({ title: title || "Text and photo", media }),
    },
  }),

  defineType({
    name: "roomList",
    title: "Room list",
    type: "object",
    description: "Shows every room that is not hidden. If there are no rooms, the section is omitted.",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      defineField({ name: "intro", title: "Introduction", type: "text", rows: 3 }),
      defineField({
        name: "featuredOnly",
        title: "Only highlighted rooms",
        type: "boolean",
        description: "Show only rooms with \"Highlight on the home page\" turned on.",
        initialValue: false,
      }),
      defineField({
        name: "limit",
        title: "Maximum rooms to show",
        type: "number",
        description: "Leave empty to show every matching room.",
        validation: (Rule) => Rule.integer().positive(),
      }),
      hiddenField,
    ],
    preview: {
      select: { title: "heading" },
      prepare: ({ title }) => ({ title: title || "Room list" }),
    },
  }),

  defineType({
    name: "amenities",
    title: "Amenities",
    type: "object",
    description: "Shows every amenity that is not hidden. If there are none, the section is omitted.",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      defineField({ name: "intro", title: "Introduction", type: "text", rows: 3 }),
      hiddenField,
    ],
    preview: {
      select: { title: "heading" },
      prepare: ({ title }) => ({ title: title || "Amenities" }),
    },
  }),

  defineType({
    name: "gallery",
    title: "Gallery",
    type: "object",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      imageListField,
      hiddenField,
    ],
    preview: {
      select: { title: "heading" },
      prepare: ({ title }) => ({ title: title || "Gallery" }),
    },
  }),

  defineType({
    name: "offer",
    title: "Offer",
    type: "object",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      bodyField,
      imageField,
      defineField({
        name: "priceNgn",
        title: "Price (naira, optional)",
        type: "number",
        description: "Whole naira only. Leave empty to show \"Contact us for rates\".",
        validation: (Rule) =>
          Rule.integer().positive().error("Enter a whole naira amount greater than zero."),
      }),
      ctaField,
      hiddenField,
    ],
    preview: {
      select: { title: "heading", media: "image" },
      prepare: ({ title, media }) => ({ title: title || "Offer", media }),
    },
  }),

  defineType({
    name: "faq",
    title: "Questions and answers",
    type: "object",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      defineField({
        name: "items",
        title: "Questions",
        type: "array",
        of: [
          {
            type: "object",
            name: "faqItem",
            fields: [
              defineField({
                name: "question",
                title: "Question",
                type: "string",
                validation: (Rule) => Rule.required(),
              }),
              defineField({ name: "answer", title: "Answer", type: "text", rows: 3 }),
            ],
            preview: { select: { title: "question" } },
          },
        ],
      }),
      hiddenField,
    ],
    preview: {
      select: { title: "heading" },
      prepare: ({ title }) => ({ title: title || "Questions and answers" }),
    },
  }),

  defineType({
    name: "location",
    title: "Location",
    type: "object",
    description: "Uses the address, map link and nearby places from Contact details.",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      bodyField,
      hiddenField,
    ],
    preview: {
      select: { title: "heading" },
      prepare: ({ title }) => ({ title: title || "Location" }),
    },
  }),

  defineType({
    name: "contact",
    title: "Contact and enquiries",
    type: "object",
    description: "Uses the contact channels, check-in times and policies from Contact details.",
    fields: [
      defineField({ name: "heading", title: "Heading", type: "string" }),
      bodyField,
      hiddenField,
    ],
    preview: {
      select: { title: "heading" },
      prepare: ({ title }) => ({ title: title || "Contact and enquiries" }),
    },
  }),
];
