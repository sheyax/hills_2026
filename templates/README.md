# Unpublished templates

Nothing in this folder is built, typed or served. It exists so the removed pages can be restored once the owner approves the facts in `hillsview-info.md`.

## What is here

| Folder | Contents |
| --- | --- |
| `pages/` | Rooms sales page and room detail, day pass, booking forms, experiences, activities, food and drinks menus, events and event detail, offers, gallery, blog list and article, about and house rules |
| `components/` | `BookingForm`, `BookNowDialog`, `MobileBookBar`, `RoomBrowser`, `RoomCard`, `FacilitiesGallery`, `SocialStrip`, `MenuList` |
| `content/` | `rooms.ts`, `facilities.ts`, `menus.ts`, `events.ts`, `offers.ts`, `experiences.ts`, `gallery.ts`, `posts.ts`, `policies.ts` |
| `lib/booking.ts` | Demo booking types, validation and the local-only submit function |
| `assets/placeholders/` | The old water-themed SVG placeholders |

## Before restoring any of it

1. Every fact must be approved in `hillsview-info.md` (change `Publish` from `ask` to `yes`).
2. Copy files back under `site/src/` at the same relative paths and fix their imports (pages in `site/src/pages/<section>/` need `../../layouts/...`).
3. Re-check `site/src/content/site.ts`: navigation, footer and contact channels are the single source of truth.
4. Replace placeholder facts (rooms, prices, hours, policies) with approved values. Do not copy the numbers in `content/`.
5. Add real photography to `site/public/images/` and update image paths and alt text.
6. Do not restore any form that claims to send a booking. Either wire a real service or keep the enquiry block.
7. Keep `noindex` until the owner approves publishing, then remove the robots meta in `site/src/layouts/Base.astro` and `site/public/robots.txt`.
8. Re-run `npm run build`, `astro check`, the link checker and the responsive audit.
