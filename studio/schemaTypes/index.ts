import { siteSettings } from "./siteSettings";
import { room } from "./room";
import { amenity, nearbyPlace, announcement } from "./amenities";
import { page } from "./page";
import { sectionTypes } from "./sections";

export const schemaTypes = [
  siteSettings,
  room,
  amenity,
  nearbyPlace,
  announcement,
  page,
  ...sectionTypes,
];
