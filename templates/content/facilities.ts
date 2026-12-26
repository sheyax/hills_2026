export interface Facility {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  hours: string;
}

export const facilities: Facility[] = [
  {
    slug: "lagoon-pool",
    name: "Lagoon pool",
    description:
      "A 25-metre pool that borrows its colour from the water beside it, with shaded cabanas along one side.",
    image: "/images/placeholders/facility-lagoon-pool.svg",
    imageAlt: "Placeholder image: lagoon pool with cabanas",
    hours: "7:00–20:00",
  },
  {
    slug: "games-room",
    name: "Games room",
    description:
      "Table tennis, pool, board games and a jukebox that guests are allowed to argue about.",
    image: "/images/placeholders/facility-games-room.svg",
    imageAlt: "Placeholder image: games room with table tennis and board games",
    hours: "9:00–23:00",
  },
  {
    slug: "kids-club",
    name: "Kids' club and playground",
    description:
      "A shaded playground and an indoor club with supervised activities in the mornings and afternoons.",
    image: "/images/placeholders/facility-kids.svg",
    imageAlt: "Placeholder image: children's playground and club room",
    hours: "8:00–18:00",
  },
  {
    slug: "restaurant-bar",
    name: "Restaurant and bar",
    description:
      "Our kitchen cooks with what comes in from the lagoon and the market that morning; the bar stays open late.",
    image: "/images/placeholders/facility-restaurant.svg",
    imageAlt: "Placeholder image: restaurant terrace and bar",
    hours: "7:00–23:00",
  },
  {
    slug: "cinema",
    name: "Open-air cinema",
    description:
      "Films under the stars on Fridays and Saturdays, with beanbags, blankets and popcorn.",
    image: "/images/placeholders/facility-cinema.svg",
    imageAlt: "Placeholder image: open-air cinema screen at night",
    hours: "Films at 19:30",
  },
  {
    slug: "firepit",
    name: "Beach firepit",
    description:
      "A low fire on the sand after sunset, with a short menu of warm drinks and marshmallows.",
    image: "/images/placeholders/facility-firepit.svg",
    imageAlt: "Placeholder image: firepit on the beach at dusk",
    hours: "18:00–22:00",
  },
  {
    slug: "spa",
    name: "Spa",
    description:
      "Two treatment rooms, a hammam-style steam room and a menu of massages, facials and scrubs.",
    image: "/images/placeholders/facility-spa.svg",
    imageAlt: "Placeholder image: spa treatment room",
    hours: "9:00–20:00",
  },
  {
    slug: "gym",
    name: "Gym",
    description:
      "A small, well-kept gym with free weights, two treadmills and a rowing machine facing the water.",
    image: "/images/placeholders/facility-gym.svg",
    imageAlt: "Placeholder image: gym with weights and water-facing windows",
    hours: "6:00–22:00",
  },
  {
    slug: "conference-room",
    name: "Conference room",
    description:
      "A 20-seat room with a projector, flip chart, reliable Wi-Fi and catering from the kitchen.",
    image: "/images/placeholders/facility-conference.svg",
    imageAlt: "Placeholder image: conference room set for a small meeting",
    hours: "Booked with events",
  },
];
