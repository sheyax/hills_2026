export interface Experience {
  slug: string;
  name: string;
  summary: string;
  duration: string;
  priceNgn: number;
  image: string;
  imageAlt: string;
}

export const experiences: Experience[] = [
  {
    slug: "floating-breakfast",
    name: "Floating breakfast",
    summary:
      "A tray of fruit, pastries and coffee set adrift in the pool while you decide whether to get in.",
    duration: "60 minutes",
    priceNgn: 28000,
    image: "/images/placeholders/experience-floating-breakfast.svg",
    imageAlt: "Placeholder image: breakfast tray floating in a pool",
  },
  {
    slug: "beachside-picnic",
    name: "Beachside picnic",
    summary:
      "A blanket, a basket and a spot far enough from the pool to hear only the water.",
    duration: "2 hours",
    priceNgn: 22000,
    image: "/images/placeholders/experience-picnic.svg",
    imageAlt: "Placeholder image: picnic blanket on the sand",
  },
  {
    slug: "romantic-dinner",
    name: "Romantic dinner",
    summary:
      "A private table on the deck, four courses and a bottle chosen by the bar.",
    duration: "3 hours",
    priceNgn: 65000,
    image: "/images/placeholders/experience-dinner.svg",
    imageAlt: "Placeholder image: candlelit dinner table on a deck",
  },
  {
    slug: "massage",
    name: "Massage in the cabana",
    summary:
      "A 60-minute massage in an open-air cabana, with the option of a steam room session before.",
    duration: "60–90 minutes",
    priceNgn: 35000,
    image: "/images/placeholders/experience-massage.svg",
    imageAlt: "Placeholder image: massage cabana with open sides",
  },
  {
    slug: "horse-riding",
    name: "Horse riding",
    summary:
      "A guided ride along the shoreline at low tide, suitable for beginners.",
    duration: "45 minutes",
    priceNgn: 30000,
    image: "/images/placeholders/experience-horse.svg",
    imageAlt: "Placeholder image: horse riding along the shoreline",
  },
  {
    slug: "quad-bike",
    name: "Quad bike trail",
    summary:
      "A short trail through the palms and back along the beach, with a guide in front.",
    duration: "30 minutes",
    priceNgn: 25000,
    image: "/images/placeholders/experience-quad.svg",
    imageAlt: "Placeholder image: quad bikes on a palm-lined trail",
  },
  {
    slug: "paint-and-chill",
    name: "Paint and chill",
    summary:
      "An easel, a palette and a view of the lagoon, with someone on hand if you want guidance.",
    duration: "90 minutes",
    priceNgn: 20000,
    image: "/images/placeholders/experience-paint.svg",
    imageAlt: "Placeholder image: easels set up facing the lagoon",
  },
  {
    slug: "kite-flying",
    name: "Kite flying",
    summary:
      "Kites for all ages on the open beach, best in the late afternoon breeze.",
    duration: "45 minutes",
    priceNgn: 8000,
    image: "/images/placeholders/experience-kite.svg",
    imageAlt: "Placeholder image: kites flying above the beach",
  },
];

export interface Activity {
  name: string;
  detail: string;
}

export const freeActivities: Activity[] = [
  { name: "Swimming pools", detail: "Lagoon pool and a shallower children's pool." },
  { name: "Games room", detail: "Table tennis, pool, darts and board games." },
  { name: "Beach volleyball", detail: "A net on the sand; equipment at the front desk." },
  { name: "Guided bird walk", detail: "Saturdays at 07:00 with our gardener." },
  { name: "Cinema nights", detail: "Films on Fridays and Saturdays at 19:30." },
  { name: "Kids' club", detail: "Supervised activities during school holidays." },
];
