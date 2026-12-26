import { defineField, defineType } from "sanity";

export const webAddressRule = (Rule: any) =>
  Rule.custom((value: string | undefined) => {
    if (!value) return true;
    return /^(https?:\/\/|mailto:|tel:|\/)/i.test(value)
      ? true
      : "Use https://, mailto:, tel:, or a /page/ on this site.";
  });

export const linkField = defineField({
  name: "link",
  title: "Link",
  type: "object",
  description: "Where the button or text link should go.",
  fields: [
    defineField({
      name: "label",
      title: "Link text",
      type: "string",
      description: "What the visitor sees, e.g. \"Enquire\" or \"See the map\".",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "href",
      title: "Web address",
      type: "string",
      description: "A full https:// address, a mailto:, a tel:, or a page on this site such as /contact/.",
      validation: webAddressRule,
    }),
  ],
});

export const bodyField = defineField({
  name: "body",
  title: "Text",
  type: "array",
  of: [
    {
      type: "block",
      styles: [
        { title: "Normal text", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Small heading", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bulleted list", value: "bullet" },
        { title: "Numbered list", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Web address",
                type: "string",
                validation: webAddressRule,
              }),
            ],
          },
        ],
      },
    },
  ],
});

const altField = defineField({
  name: "alt",
  title: "Description of the photo",
  type: "string",
  description:
    "One short sentence for people who cannot see it, e.g. \"Double room with a balcony\".",
  validation: (Rule) =>
    Rule.required().min(5).max(160).error("Write a short description of the photo."),
});

export const imageField = defineField({
  name: "image",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [altField],
  validation: (Rule) => Rule.custom((value: any) =>
    value && (!value.alt || String(value.alt).trim().length < 5)
      ? "Write a short description of the photo."
      : true,
  ),
});

export const photoField = defineField({
  name: "photos",
  title: "Photos",
  type: "array",
  description: "Add photos in the order you want them shown. Every photo needs a short description.",
  of: [
    {
      type: "image",
      options: { hotspot: true },
      fields: [altField],
    },
  ],
});

export const imageListField = defineField({
  name: "images",
  title: "Photos",
  type: "array",
  description: "Add photos in the order you want them shown. Every photo needs a description.",
  of: [
    {
      type: "image",
      options: { hotspot: true },
      fields: [altField],
    },
  ],
});

export const hiddenField = defineField({
  name: "hidden",
  title: "Hide this section",
  type: "boolean",
  description: "When hidden, the section disappears from the page with no empty space left behind.",
  initialValue: false,
});
