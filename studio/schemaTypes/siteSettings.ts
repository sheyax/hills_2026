import { defineField, defineType } from "sanity";
import { webAddressRule } from "./shared";

const phoneRule = (Rule: any) =>
  Rule.regex(/^[+()\d][\d\s().-]{6,}$/, {
    name: "phone",
    invert: false,
  }).error("Enter a phone number, for example +234 805 456 5168.");

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Contact details",
  type: "document",
  fields: [
    defineField({
      name: "businessName",
      title: "Business name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "area",
      title: "Area",
      type: "string",
      description: "For example: Katampe, Abuja, Nigeria.",
    }),
    defineField({
      name: "setting",
      title: "Setting",
      type: "string",
      description: "For example: by Katampe Hill.",
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      description: "Leave empty to hide it everywhere.",
      validation: phoneRule,
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      type: "string",
      description: "Use the full number with country code, e.g. +234 805 456 5168.",
      validation: phoneRule,
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) =>
        Rule.regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/).error("Enter a valid email address."),
    }),
    defineField({
      name: "address",
      title: "Street address",
      type: "string",
      description: "Leave empty if the owner has not approved an address.",
    }),
    defineField({
      name: "mapUrl",
      title: "Map link",
      type: "url",
      description: "A Google Maps or similar link. Leave empty to hide the map link.",
      validation: webAddressRule,
    }),
    defineField({
      name: "instagram",
      title: "Instagram",
      type: "url",
      validation: webAddressRule,
    }),
    defineField({
      name: "facebook",
      title: "Facebook",
      type: "url",
      validation: webAddressRule,
    }),
    defineField({
      name: "checkIn",
      title: "Check-in time",
      type: "string",
      description: "For example: 14:00.",
    }),
    defineField({
      name: "checkOut",
      title: "Check-out time",
      type: "string",
      description: "For example: 11:00.",
    }),
    defineField({
      name: "policies",
      title: "Policies",
      type: "array",
      description: "Short, plain-language rules. Leave empty to hide the policies block.",
      of: [
        {
          type: "object",
          name: "policy",
          fields: [
            defineField({
              name: "title",
              title: "Policy name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "body",
              title: "Text",
              type: "text",
              rows: 3,
            }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Contact details" }),
  },
});
