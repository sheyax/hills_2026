export interface ResortEvent {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  capacity: string;
  idealFor: string;
  inclusions: string[];
  image: string;
  imageAlt: string;
}

export const events: ResortEvent[] = [
  {
    slug: "team-building",
    name: "Team building",
    tagline: "A working day that ends on the sand",
    summary:
      "Bring the team out of the meeting room for a day of lagoon-side challenges, a long lunch and a short walk back to the office feeling human again.",
    capacity: "20–120 guests",
    idealFor: "Quarterly offsites, retreats and planning days",
    inclusions: [
      "Half-day conference room with projector",
      "Facilitated beach challenges",
      "Lunch from the kitchen",
      "Pool and games room access",
      "Optional evening firepit",
    ],
    image: "/images/placeholders/event-team-building.svg",
    imageAlt: "Placeholder image: team games on the beach",
  },
  {
    slug: "celebrations",
    name: "Celebrations",
    tagline: "Birthdays, anniversaries and everything in between",
    summary:
      "A long table under the palms, a menu built around the guest of honour and a team that quietly handles the rest.",
    capacity: "10–80 guests",
    idealFor: "Birthdays, anniversaries and family reunions",
    inclusions: [
      "Private terrace or beach setup",
      "Set menu or small plates",
      "Cake and decor coordination",
      "Music and lighting",
      "Late bar option",
    ],
    image: "/images/placeholders/event-celebrations.svg",
    imageAlt: "Placeholder image: celebration dinner table under palms",
  },
  {
    slug: "weddings",
    name: "Weddings",
    tagline: "Say it with the lagoon behind you",
    summary:
      "Beachfront ceremonies, garden receptions and enough rooms on site for the people who matter most to stay the weekend.",
    capacity: "30–150 guests",
    idealFor: "Beach ceremonies, receptions and welcome dinners",
    inclusions: [
      "Ceremony on the sand",
      "Garden or terrace reception",
      "Bridal suite and guest room block",
      "Menu tasting",
      "Event coordinator",
    ],
    image: "/images/placeholders/event-weddings.svg",
    imageAlt: "Placeholder image: wedding aisle on the beach",
  },
  {
    slug: "photo-shoots",
    name: "Photo shoots",
    tagline: "Late light, water and quiet corners",
    summary:
      "Our quieter weekdays are open to editorial, brand and personal shoots, with rooms available as changing space.",
    capacity: "Up to 20 people",
    idealFor: "Brand, fashion, editorial and portrait shoots",
    inclusions: [
      "Access to lagoon, gardens and rooms",
      "Changing room and storage",
      "Power and Wi-Fi",
      "Catering on request",
      "Early or late access by arrangement",
    ],
    image: "/images/placeholders/event-photo-shoots.svg",
    imageAlt: "Placeholder image: photo shoot at golden hour by the lagoon",
  },
];

export const getEvent = (slug: string): ResortEvent | undefined =>
  events.find((event) => event.slug === slug);
