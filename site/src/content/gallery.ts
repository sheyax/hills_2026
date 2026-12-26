export interface GalleryItem {
  id: string;
  alt: string;
  image: string;
  category: "Beach" | "Rooms" | "Dining" | "Facilities";
  span: "wide" | "tall" | "square";
}

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    alt: "Placeholder image: drone view of the lagoon and pool",
    image: "/images/placeholders/gallery-01.svg",
    category: "Beach",
    span: "wide",
  },
  {
    id: "g2",
    alt: "Placeholder image: cabana by the pool at noon",
    image: "/images/placeholders/gallery-02.svg",
    category: "Facilities",
    span: "tall",
  },
  {
    id: "g3",
    alt: "Placeholder image: breakfast served on the deck",
    image: "/images/placeholders/gallery-03.svg",
    category: "Dining",
    span: "square",
  },
  {
    id: "g4",
    alt: "Placeholder image: pool ladder and clear water",
    image: "/images/placeholders/gallery-04.svg",
    category: "Facilities",
    span: "tall",
  },
  {
    id: "g5",
    alt: "Placeholder image: firepit on the sand in the evening",
    image: "/images/placeholders/gallery-05.svg",
    category: "Beach",
    span: "square",
  },
  {
    id: "g6",
    alt: "Placeholder image: spa veranda with plants",
    image: "/images/placeholders/gallery-06.svg",
    category: "Facilities",
    span: "square",
  },
  {
    id: "g7",
    alt: "Placeholder image: games room shelves and table",
    image: "/images/placeholders/gallery-07.svg",
    category: "Facilities",
    span: "wide",
  },
  {
    id: "g8",
    alt: "Placeholder image: children building sandcastles",
    image: "/images/placeholders/gallery-08.svg",
    category: "Beach",
    span: "square",
  },
  {
    id: "g9",
    alt: "Placeholder image: cocktails on the bar counter",
    image: "/images/placeholders/gallery-09.svg",
    category: "Dining",
    span: "tall",
  },
  {
    id: "g10",
    alt: "Placeholder image: cinema screen under the stars",
    image: "/images/placeholders/gallery-10.svg",
    category: "Facilities",
    span: "wide",
  },
  {
    id: "g11",
    alt: "Placeholder image: kayaks pulled up on the shore",
    image: "/images/placeholders/gallery-11.svg",
    category: "Beach",
    span: "square",
  },
  {
    id: "g12",
    alt: "Placeholder image: terrace suite interior",
    image: "/images/placeholders/gallery-12.svg",
    category: "Rooms",
    span: "square",
  },
];

export const galleryCategories = ["Beach", "Rooms", "Dining", "Facilities"] as const;
