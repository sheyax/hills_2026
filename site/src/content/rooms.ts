export type RoomType = "Beachfront" | "Family" | "Overwater" | "Apartment" | "Garden";

export interface Room {
  slug: string;
  name: string;
  type: RoomType;
  sizeM2: number;
  sleeps: number;
  beds: string;
  view: string;
  priceNgn: number;
  summary: string;
  description: string[];
  features: string[];
  image: string;
  imageAlt: string;
}

export const rooms: Room[] = [
  {
    slug: "beachfront-room",
    name: "Beachfront Room",
    type: "Beachfront",
    sizeM2: 22,
    sleeps: 2,
    beds: "One king bed",
    view: "Balcony with lagoon view",
    priceNgn: 185000,
    summary: "A calm first-floor room that opens onto the lagoon.",
    description: [
      "Wake up to water on the other side of the glass. The Beachfront Room keeps things simple: a generous king bed, a balcony wide enough for two chairs, and the lagoon a few steps from your door.",
      "Pale plaster, warm timber and deep teal textiles keep the room quiet at midday, while the balcony catches the breeze in the evening.",
    ],
    features: [
      "Air conditioning and ceiling fan",
      "Private balcony with lagoon view",
      "Breakfast for two included",
      "Rain shower",
      "High-speed Wi-Fi",
      "Room safe and minibar",
    ],
    image: "/images/placeholders/room-beachfront.svg",
    imageAlt: "Placeholder image: beachfront room with a balcony overlooking the lagoon",
  },
  {
    slug: "beachfront-suite",
    name: "Beachfront Suite",
    type: "Beachfront",
    sizeM2: 34,
    sleeps: 3,
    beds: "One king bed and a sofa bed",
    view: "Beachfront balcony",
    priceNgn: 265000,
    summary: "A suite with a separate sitting corner and a wider terrace.",
    description: [
      "The Beachfront Suite adds a sitting corner, a writing desk and a terrace that faces the water end of the beach.",
      "It suits couples who like space to spread out, or a small family that wants the beach within a minute of the bed.",
    ],
    features: [
      "Separate sitting area",
      "Beachfront terrace",
      "Breakfast for two included",
      "Espresso machine",
      "Rain shower and soaking tub",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-beachfront-suite.svg",
    imageAlt: "Placeholder image: beachfront suite sitting area with sea-facing doors",
  },
  {
    slug: "horizon-suite",
    name: "Horizon Suite",
    type: "Beachfront",
    sizeM2: 40,
    sleeps: 3,
    beds: "One king bed",
    view: "Corner windows with lagoon and garden views",
    priceNgn: 310000,
    summary: "Corner windows, two exposures and the longest light of the day.",
    description: [
      "A corner suite on the upper floor with windows on two sides: lagoon to the south, gardens to the east.",
      "The Horizon Suite is our quietest room. It has a deep window seat, a small library and a terrace positioned for sunset.",
    ],
    features: [
      "Corner exposure with sunset terrace",
      "Window seat and reading library",
      "Breakfast for two included",
      "Nespresso machine",
      "Rain shower",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-horizon-suite.svg",
    imageAlt: "Placeholder image: corner suite with lagoon and garden windows",
  },
  {
    slug: "beach-family-room",
    name: "Beach Family Room",
    type: "Family",
    sizeM2: 38,
    sleeps: 4,
    beds: "One king bed and two singles",
    view: "Garden terrace with sea glimpses",
    priceNgn: 295000,
    summary: "Space for four, with a terrace that leads straight to the sand.",
    description: [
      "Two sleeping zones share one long room: a king for the grown-ups and two singles behind a half wall for the children.",
      "The terrace opens onto the garden path, so sandcastle trips do not have to cross the lobby.",
    ],
    features: [
      "Two sleeping zones",
      "Garden terrace",
      "Breakfast for four included",
      "Fridge and kettle",
      "Child-safe balcony door",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-beach-family.svg",
    imageAlt: "Placeholder image: family room with a king bed and two single beds",
  },
  {
    slug: "connecting-family-rooms",
    name: "Connecting Family Rooms",
    type: "Family",
    sizeM2: 44,
    sleeps: 5,
    beds: "Two king rooms joined by an internal door",
    view: "Two private terraces",
    priceNgn: 340000,
    summary: "Two rooms, one door: togetherness with a place to retreat.",
    description: [
      "A pair of rooms joined by an internal door, each with its own bathroom and terrace.",
      "It works for families with older children, or two couples travelling together who want privacy at night.",
    ],
    features: [
      "Two full bathrooms",
      "Internal connecting door",
      "Two private terraces",
      "Breakfast for four included",
      "Two minibars",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-connecting.svg",
    imageAlt: "Placeholder image: two connecting rooms with private terraces",
  },
  {
    slug: "garden-studio",
    name: "Garden Studio",
    type: "Garden",
    sizeM2: 24,
    sleeps: 2,
    beds: "One queen bed",
    view: "Private garden patio",
    priceNgn: 165000,
    summary: "The quietest corner of the property, set back among the palms.",
    description: [
      "A compact studio with a patio of its own, tucked behind the main building among older palms.",
      "Garden Studio guests get the same beach access and breakfast as everyone else, with a little more shade and a little less noise.",
    ],
    features: [
      "Private garden patio",
      "Queen bed",
      "Breakfast for two included",
      "Walk-in shower",
      "High-speed Wi-Fi",
      "Kettle and mini fridge",
    ],
    image: "/images/placeholders/room-garden-studio.svg",
    imageAlt: "Placeholder image: garden studio with a shaded private patio",
  },
  {
    slug: "two-bedroom-apartment",
    name: "Two-Bedroom Apartment",
    type: "Apartment",
    sizeM2: 62,
    sleeps: 5,
    beds: "Two bedrooms and a sofa bed",
    view: "Dining terrace above the gardens",
    priceNgn: 420000,
    summary: "A full apartment for longer stays and slower mornings.",
    description: [
      "Two bedrooms, two bathrooms, a living room and a kitchen that is genuinely usable for a week.",
      "The dining terrace looks over the gardens and is close enough to the lagoon to hear it at night.",
    ],
    features: [
      "Full kitchen and dining table",
      "Two bedrooms, two bathrooms",
      "Living room with sofa bed",
      "Dining terrace",
      "Washing machine",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-loft-apartment.svg",
    imageAlt: "Placeholder image: two-bedroom apartment living room and terrace",
  },
  {
    slug: "overwater-studio",
    name: "Overwater Studio",
    type: "Overwater",
    sizeM2: 30,
    sleeps: 2,
    beds: "One king bed",
    view: "Overwater deck",
    priceNgn: 355000,
    summary: "A single room on stilts with the lagoon underneath.",
    description: [
      "The Overwater Studio is one room, one deck and a great deal of water. Glass doors open the full width of the room.",
      "At night the deck lights are kept low so the lagoon stays dark and the sky does the work.",
    ],
    features: [
      "Overwater deck with ladder",
      "Floor-to-ceiling glass doors",
      "Breakfast delivered to the deck",
      "Rain shower",
      "High-speed Wi-Fi",
      "Minibar",
    ],
    image: "/images/placeholders/room-overwater-studio.svg",
    imageAlt: "Placeholder image: overwater studio with a deck over the lagoon",
  },
  {
    slug: "overwater-loft",
    name: "Overwater Loft",
    type: "Overwater",
    sizeM2: 46,
    sleeps: 3,
    beds: "One king bed and a daybed",
    view: "Upper sun deck",
    priceNgn: 455000,
    summary: "Two levels over the water, with a sun deck on top.",
    description: [
      "A lofted room with the bed on the upper level and a sitting room below, both looking out over the lagoon.",
      "The upper deck is the reason to book it: a private place to watch the sky change.",
    ],
    features: [
      "Two-level layout",
      "Upper sun deck",
      "Breakfast delivered to the deck",
      "Rain shower",
      "Espresso machine",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-overwater-loft.svg",
    imageAlt: "Placeholder image: overwater loft with an upper sun deck",
  },
  {
    slug: "overwater-terrace-suite",
    name: "Overwater Terrace Suite",
    type: "Overwater",
    sizeM2: 54,
    sleeps: 3,
    beds: "One king bed and a daybed",
    view: "Private plunge pool and terrace",
    priceNgn: 560000,
    summary: "Our largest overwater room, with a plunge pool of its own.",
    description: [
      "The Terrace Suite has a plunge pool on the deck, an outdoor shower and a sitting room that opens completely to the lagoon.",
      "It is the room we suggest for anniversaries, proposals and anyone who wants the water to be the whole point of the trip.",
    ],
    features: [
      "Private plunge pool",
      "Outdoor shower",
      "Separate sitting room",
      "Breakfast delivered to the deck",
      "Espresso machine",
      "High-speed Wi-Fi",
    ],
    image: "/images/placeholders/room-overwater-suite.svg",
    imageAlt: "Placeholder image: overwater terrace suite with plunge pool",
  },
];

export const roomTypes: RoomType[] = [
  "Beachfront",
  "Family",
  "Overwater",
  "Apartment",
  "Garden",
];

export const getRoom = (slug: string): Room | undefined =>
  rooms.find((room) => room.slug === slug);
