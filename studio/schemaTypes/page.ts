import { defineField, defineType } from "sanity";

const fixedIds = ["page-home", "page-contact"];
const isFixed = (document: { _id?: string } | undefined) =>
  Boolean(document?._id && fixedIds.includes(document._id));

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      validation: (Rule) => Rule.required().error("Give the page a title."),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: "The part after the domain, for example rooms or good-to-know.",
      options: { source: "title", maxLength: 96 },
      hidden: ({ document }) => isFixed(document),
      validation: (Rule) =>
        Rule.custom((slug, context) => {
          if (isFixed(context.document)) return true;
          if (!slug?.current) return "Add a web address.";
          return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : "Use lowercase letters and hyphens only.";
        }),
    }),
    defineField({
      name: "sections",
      title: "Page sections",
      type: "array",
      description: "Add sections, hide them, or drag them into a new order.",
      of: [
        "hero",
        "textImage",
        "roomList",
        "amenities",
        "gallery",
        "offer",
        "faq",
        "location",
        "contact",
      ].map((type) => ({ type })),
    }),
    defineField({
      name: "showInMenu",
      title: "Show in the menu",
      type: "boolean",
      description: "When off, the page is reachable by its web address but not listed in the menu.",
      initialValue: true,
      hidden: ({ document }) => isFixed(document),
    }),
    defineField({
      name: "menuOrder",
      title: "Menu order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 10,
      hidden: ({ document }) => isFixed(document),
    }),
    defineField({
      name: "hidden",
      title: "Hide this page",
      type: "boolean",
      description: "Hidden pages are removed from the site and every menu.",
      initialValue: false,
      hidden: ({ document }) => isFixed(document),
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current", hidden: "hidden" },
    prepare: ({ title, slug, hidden }) => ({
      title,
      subtitle: [`/${slug ?? ""}/`, hidden ? "hidden" : undefined].filter(Boolean).join(" · "),
    }),
  },
});
