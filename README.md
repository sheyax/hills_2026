# Hillsview Apartment

A small, fact-only website for Hillsview Apartment, an apartment hotel in Katampe, Abuja, by Katampe Hill. Built with Astro 6, strict TypeScript, plain CSS and theory-free content files.

## What this site publishes

Only facts confirmed in `hillsview-info.md` with `Publish = yes`:

- Name: Hillsview Apartment
- Area: Katampe, Abuja, Nigeria
- Setting: by Katampe Hill
- Instagram: <https://www.instagram.com/hillsviewapartment/>
- Facebook: <https://www.facebook.com/hillsviewapartment/>

Everything else — rooms, rates, amenities, hours, policies, addresses, phone, email, WhatsApp, map, distances, reviews, history — is unpublished until the owner approves it. Nothing on the site is invented.

The pages are `noindex, nofollow`, and `site/public/robots.txt` disallows the whole site until the facts are approved.

## Run it

Requires Node.js 22.12 or newer (Astro 6). From this directory:

```bash
cd site
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in site/dist
npm run preview    # serve the built site
npm run check      # astro check
```

## Structure

| Path | Purpose |
| --- | --- |
| `site/src/content/site.ts` | **The single source of truth**: name, area, setting, social links, navigation, footer |
| `site/src/components/EnquiryLinks.astro` | Instagram and Facebook enquiry block used on every page |
| `site/src/pages/index.astro` | Home: identity, location summary, room enquiry, contact |
| `site/src/pages/rooms/index.astro` | Rooms: enquiry-only; no room types, counts or rates until approved |
| `site/src/pages/book/overnight.astro` | Overnight enquiry page; no form and no payment |
| `site/src/pages/location.astro` | Katampe and Katampe Hill only |
| `site/src/pages/contact.astro` | Instagram and Facebook |
| `site/src/pages/privacy.astro` | What this website itself does (no forms, no cookies, no analytics) |
| `site/src/pages/404.astro` | Not found |
| `site/src/styles/` | Tokens and base styles (layout system kept) |
| `site/public/images/placeholders/` | Five neutral, non-claiming SVG placeholders |
| `templates/` | **Unpublished** pages, components, content and assets kept for when facts arrive |

## Booking and contact

There are no forms anywhere in the build. Enquiries go to Instagram and Facebook only, using plain links. When an approved phone, WhatsApp or email arrives, add it to `site/src/content/site.ts` and to the header/footer components.

## Facts still missing (do not publish until approved)

- Room types with bed, capacity, size, features and count; nightly rates and what they include
- Check-in and check-out times, deposit, cancellation, child policy
- Yes/no on Wi-Fi, power backup, security, pool, gym, meeting/event space
- Restaurant and bar hours and menu
- Approved street address, phone, WhatsApp, email, map link
- Booking and payment method
- Logo and photos with permission, plus reviews and business history
- Owner approval of the amenities list and the four nearby distances in `hillsview-info.md`

## Unpublished templates

`templates/` keeps the removed work so it can be restored once facts are approved:

- `templates/pages/` — rooms (sales version), room detail, day pass, booking forms, experiences, menus, events, offers, gallery, blog, about and house rules
- `templates/components/` — booking form, dialogs, room cards/browser, menus, facility and social strips
- `templates/content/` — the invented rooms, facilities, menus, events, offers, experiences, gallery, posts and policies
- `templates/assets/placeholders/` — the old water-themed placeholders
- `templates/lib/booking.ts` — the demo submit/validation logic

The templates are outside `site/` so they are never built, typed or served. See `templates/README.md` before restoring anything.

## Verification

From the repository root, after `npm run build` in `site/`:

```bash
node scripts/check-links.mjs            # internal links and assets in site/dist
node scripts/check-facts.mjs            # no unapproved claims, no forms, noindex on every page
cd site && npx astro check              # types
node tools/observe/audit.mjs http://localhost:4321     # 390/768/1440 overflow + screenshots
node tools/observe/interactions.mjs http://localhost:4321
node tools/observe/overflow.mjs http://localhost:4321/ 390
```

`docs/teardown.md` is the earlier study of the reference site and is not a source of facts about Hillsview.
