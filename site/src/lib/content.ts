import { contentClient, hasDraftAccess, publishedClient } from "./sanity";
import type {
  AmenityDoc,
  AnnouncementDoc,
  NearbyDoc,
  PageDoc,
  RoomDoc,
  SiteSettings,
} from "./types";

const pageProjection = `{
  _id,
  title,
  slug,
  showInMenu,
  menuOrder,
  hidden,
  sections[]
}`;

const roomProjection = `{
  _id, name, slug, description, priceNgn, sleeps, beds, sizeM2, features, order, hidden, featured,
  photos[]{alt, "asset": asset->{url, metadata{dimensions}}}
}`;

const cache = new Map<string, Promise<unknown>>();
const cached = <T>(request: Request, key: string, load: () => Promise<T>): Promise<T> => {
  if (hasDraftAccess(request)) return load();
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as Promise<T>;
};

export const getSiteSettings = (request: Request): Promise<SiteSettings> =>
  cached(request, "settings", () =>
    contentClient(request).fetch<SiteSettings>(`*[_type == "siteSettings"][0]{
      businessName, area, setting, phone, whatsapp, email, address, mapUrl,
      instagram, facebook, checkIn, checkOut, policies
    }`),
  );

export const getMenuPages = (request: Request): Promise<PageDoc[]> =>
  cached(request, "menu-pages", () =>
    contentClient(request).fetch<PageDoc[]>(
      `*[_type == "page" && hidden != true && showInMenu == true && _id != "page-home" && _id != "page-contact"]
        | order(menuOrder asc, title asc){ _id, title, slug, showInMenu, menuOrder, hidden }`,
    ),
  );

export const getPageById = (id: string, request: Request): Promise<PageDoc | null> =>
  contentClient(request).fetch<PageDoc | null>(
    `*[_id == $id][0]${pageProjection}`,
    { id },
  );

export const getPageBySlug = (slug: string, request: Request): Promise<PageDoc | null> =>
  contentClient(request).fetch<PageDoc | null>(
    `*[_type == "page" && slug.current == $slug ${hasDraftAccess(request) ? "" : "&& hidden != true"}][0]${pageProjection}`,
    { slug },
  );

export const getPageSlugs = (): Promise<string[]> =>
  publishedClient().fetch<string[]>(
    `*[_type == "page" && hidden != true && defined(slug.current) && _id != "page-home" && _id != "page-contact"].slug.current`,
  );

export const getRooms = (
  request: Request,
  includeHidden = false,
): Promise<RoomDoc[]> =>
  cached(request, "rooms", () =>
    contentClient(request).fetch<RoomDoc[]>(
      `*[_type == "room" ${includeHidden ? "" : "&& hidden != true"}] | order(order asc, name asc)${roomProjection}`,
    ),
  );

export const getRoomBySlug = (
  slug: string,
  request: Request,
  includeHidden = false,
): Promise<RoomDoc | null> =>
  contentClient(request).fetch<RoomDoc | null>(
    `*[_type == "room" && slug.current == $slug ${includeHidden ? "" : "&& hidden != true"}][0]${roomProjection}`,
    { slug },
  );

export const getRoomSlugs = (): Promise<string[]> =>
  publishedClient().fetch<string[]>(
    `*[_type == "room" && hidden != true && defined(slug.current)].slug.current`,
  );

export const getAmenities = (request: Request): Promise<AmenityDoc[]> =>
  cached(request, "amenities", () =>
    contentClient(request).fetch<AmenityDoc[]>(
      `*[_type == "amenity" && hidden != true] | order(order asc, name asc){ _id, name, note, order, hidden }`,
    ),
  );

export const getNearby = (request: Request): Promise<NearbyDoc[]> =>
  cached(request, "nearby", () =>
    contentClient(request).fetch<NearbyDoc[]>(
      `*[_type == "nearbyPlace" && hidden != true] | order(order asc, name asc){ _id, name, distance, note, order, hidden }`,
    ),
  );

export const getAnnouncement = (request: Request): Promise<AnnouncementDoc | null> =>
  cached(request, "announcement", () =>
    contentClient(request).fetch<AnnouncementDoc | null>(
      `*[_type == "announcement"][0]{ text, link, startDate, endDate }`,
    ),
  );

export const announcementIsActive = (
  announcement: AnnouncementDoc | null,
): announcement is AnnouncementDoc => {
  if (!announcement?.text?.trim()) return false;
  const today = new Date();
  const start = announcement.startDate
    ? new Date(`${announcement.startDate}T00:00:00`)
    : undefined;
  const end = announcement.endDate
    ? new Date(`${announcement.endDate}T23:59:59`)
    : undefined;
  if (start && today < start) return false;
  if (end && today > end) return false;
  return true;
};
