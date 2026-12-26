export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: "Hillsview Apartment",
  kind: "apartment hotel",
  area: "Katampe, Abuja, Nigeria",
  areaShort: "Katampe, Abuja",
  setting: "by Katampe Hill",
  description:
    "Hillsview Apartment is an apartment hotel in Katampe, Abuja, by Katampe Hill.",
  social: {
    instagram: "https://www.instagram.com/hillsviewapartment/",
    facebook: "https://www.facebook.com/hillsviewapartment/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/rooms/" },
    { label: "Location", href: "/location/" },
    { label: "Contact", href: "/contact/" },
  ] satisfies NavLink[],
  footer: [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/rooms/" },
    { label: "Location", href: "/location/" },
    { label: "Contact", href: "/contact/" },
    { label: "Privacy", href: "/privacy/" },
  ] satisfies NavLink[],
} as const;
