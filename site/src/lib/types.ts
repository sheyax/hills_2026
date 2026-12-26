export interface PolicyItem {
  title: string;
  body?: string;
}

export interface SiteSettings {
  businessName?: string;
  area?: string;
  setting?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapUrl?: string;
  instagram?: string;
  facebook?: string;
  checkIn?: string;
  checkOut?: string;
  policies?: PolicyItem[];
}

export interface SanityImage {
  asset?: { _ref?: string; url?: string; metadata?: { dimensions?: { width: number; height: number } } };
  alt?: string;
}

export interface PageLink {
  label?: string;
  href?: string;
}

export interface PageDoc {
  _id: string;
  title?: string;
  slug?: { current?: string };
  showInMenu?: boolean;
  menuOrder?: number;
  hidden?: boolean;
  sections?: Section[];
}

export type Section =
  | (SectionBase & { _type: "hero"; heading?: string; subheading?: string; image?: SanityImage; cta?: PageLink })
  | (SectionBase & { _type: "textImage"; heading?: string; body?: unknown[]; image?: SanityImage; imagePosition?: string })
  | (SectionBase & { _type: "roomList"; heading?: string; intro?: string; featuredOnly?: boolean; limit?: number })
  | (SectionBase & { _type: "amenities"; heading?: string; intro?: string })
  | (SectionBase & { _type: "gallery"; heading?: string; images?: SanityImage[] })
  | (SectionBase & { _type: "offer"; heading?: string; body?: unknown[]; image?: SanityImage; priceNgn?: number; cta?: PageLink })
  | (SectionBase & { _type: "faq"; heading?: string; items?: { question?: string; answer?: string }[] })
  | (SectionBase & { _type: "location"; heading?: string; body?: unknown[] })
  | (SectionBase & { _type: "contact"; heading?: string; body?: unknown[] });

export interface SectionBase {
  _key?: string;
  hidden?: boolean;
}

export interface RoomDoc {
  _id: string;
  name?: string;
  slug?: { current?: string };
  description?: unknown[];
  priceNgn?: number;
  sleeps?: number;
  beds?: string;
  sizeM2?: number;
  features?: string[];
  photos?: SanityImage[];
  order?: number;
  hidden?: boolean;
  featured?: boolean;
}

export interface AmenityDoc {
  _id: string;
  name?: string;
  note?: string;
  order?: number;
  hidden?: boolean;
}

export interface NearbyDoc {
  _id: string;
  name?: string;
  distance?: string;
  note?: string;
  order?: number;
  hidden?: boolean;
}

export interface AnnouncementDoc {
  text?: string;
  link?: PageLink;
  startDate?: string;
  endDate?: string;
}
