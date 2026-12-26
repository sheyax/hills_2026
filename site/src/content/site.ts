export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: "Hillsview Apartment",
  shortName: "Hillsview",
  tagline: "A lagoon-side stay in Lagos",
  description:
    "Hillsview Apartment is a lagoon-side beach resort in Lagos for overnight stays, day passes, celebrations and slow weekends.",
  contact: {
    email: "hello@hillsview.example",
    phone: "+234 000 000 0000",
    phoneHref: "+2340000000000",
    address: "Hillsview Close, off Lagoon Road, Lekki, Lagos, Nigeria",
    hours: "Front desk 7:00–22:00 daily",
  },
  booking: {
    overnight: "/book/overnight/",
    dayPass: "/book/day-pass/",
  },
  nav: [
    { label: "Rooms", href: "/rooms/" },
    { label: "Day pass", href: "/day-pass/" },
    { label: "Experiences", href: "/experiences/" },
    { label: "Menus", href: "/menu/" },
    { label: "Events", href: "/events/" },
    { label: "Offers", href: "/offers/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Blog", href: "/blog/" },
  ] satisfies NavLink[],
  footer: {
    stay: [
      { label: "Rooms and suites", href: "/rooms/" },
      { label: "Day pass", href: "/day-pass/" },
      { label: "Offers", href: "/offers/" },
      { label: "Book a stay", href: "/book/overnight/" },
    ] satisfies NavLink[],
    explore: [
      { label: "Experiences", href: "/experiences/" },
      { label: "Activities", href: "/experiences/activities/" },
      { label: "Food menu", href: "/menu/" },
      { label: "Drinks menu", href: "/menu/drinks/" },
      { label: "Gallery", href: "/gallery/" },
    ] satisfies NavLink[],
    resort: [
      { label: "About Hillsview", href: "/about/" },
      { label: "House rules", href: "/about/house-rules/" },
      { label: "Events", href: "/events/" },
      { label: "Contact", href: "/contact/" },
      { label: "Privacy policy", href: "/privacy/" },
    ] satisfies NavLink[],
  },
} as const;
