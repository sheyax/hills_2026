export interface Offer {
  slug: string;
  name: string;
  duration: string;
  summary: string;
  priceNgn: number;
  priceLabel: string;
  includes: string[];
  image: string;
  imageAlt: string;
}

export const offers: Offer[] = [
  {
    slug: "midweek-lagoon",
    name: "Midweek lagoon escape",
    duration: "Two nights, Sunday to Thursday",
    summary:
      "Fewer people, cooler light and a room upgrade when one is free. Book two midweek nights and breakfast moves to the deck.",
    priceNgn: 330000,
    priceLabel: "from ₦330,000 for two nights",
    includes: [
      "Two nights in a Beachfront Room",
      "Breakfast served on the deck",
      "Late checkout at 14:00",
      "Free room upgrade when available",
    ],
    image: "/images/placeholders/offer-midweek.svg",
    imageAlt: "Placeholder image: quiet lagoon at midweek",
  },
  {
    slug: "family-day",
    name: "Family day bundle",
    duration: "One day, any weekday",
    summary:
      "Two adults and two children on a Day Pass Plus, with a reserved cabana and a late lunch for the table.",
    priceNgn: 62000,
    priceLabel: "₦62,000 for two adults and two children",
    includes: [
      "Day Pass Plus for four",
      "Reserved pool cabana",
      "Lunch for the table",
      "Playground and kids' club access",
    ],
    image: "/images/placeholders/offer-daypass.svg",
    imageAlt: "Placeholder image: cabana and pool on a family day",
  },
  {
    slug: "two-night-retreat",
    name: "Two-night retreat",
    duration: "Two nights with a spa credit",
    summary:
      "An Overwater Studio, a 60-minute massage each and the slowest breakfast on the lagoon.",
    priceNgn: 780000,
    priceLabel: "from ₦780,000 for two nights",
    includes: [
      "Two nights in an Overwater Studio",
      "60-minute massage for two",
      "Breakfast on the deck daily",
      "Late checkout at 14:00",
    ],
    image: "/images/placeholders/offer-retreat.svg",
    imageAlt: "Placeholder image: overwater deck at sunset",
  },
];
