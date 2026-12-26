# Ziba Beach Resort — website teardown

Study of <https://zibabeachresort.com/> on 2026-12-26, for the Hillsview Apartment build (RIGHTS = `inspired`). Findings are marked **observed** (directly captured) or **inferred** (reasoned from markup, CSS or screenshots without a direct measurement). Nothing here is reusable content: no names, logos, photos, copy, prices, ratings or contact details are carried into the new site.

## Method and tool notes

- The `rea` MCP server failed to connect in this session (`CONNECT_TIMEOUT`). All REA work was done through the equivalent CLI, `npx -y rea-agents@7.2.0`, on a portable Node 24 at `tools/node24` (every published REA release requires Node ≥ 22.19; the system Node is 22.12.0).
- The connect-mode attach path was tested first: `inspect-web-page` succeeded read-only, but `capture-browser-scenario` in connect mode failed before its first step (`execution_failure`, no diagnostics; likely Playwright's bundled driver vs Chrome 159). All scenario captures therefore ran in **launch mode** with the installed Chrome 159 in headless mode.
- 24 templates were captured at desktop 1440×900 and mobile 390×844: `scenario_start` plus `PageDown` scroll steps with screenshots, final DOM, accessibility tree and URL. The scenario vocabulary has no scroll action, so full-page coverage is successive viewport screenshots (identical consecutive frames removed by `tools/rea/extract.py`).
- Two interaction limits: the gallery item is an animated Elementor link whose pointer click never became actionable, so the lightbox was opened through the item's own documented `data-e-action-hash` URL instead (this *is* the page's own trigger); a desktop submenu opens on hover, so the desktop dropdown was captured on the only click-toggled submenu ("Menu"), while the mobile overlay expands any submenu on tap.
- Raw evidence: `docs/teardown-evidence/*.json`; extracted screenshots: `docs/captures/<page>/<viewport>/`; accessibility outlines: `docs/teardown-evidence/summaries/`.

## 1. Sitemap

**observed** from `robots.txt` → `sitemaps.xml` (page, post, product sitemaps) plus the live nav and footer.

Home and primary pages:

```
/                         /rooms/                    /rooms/<10 room slugs>
/day-pass/                /book-now/ (app subdomain) /overnight-stay-booking/
/search-availability/     /experiences/              /experiences/activities/
/events/                  /events/team-bonding/      /events/celebrations/
/events/weddings/         /events/shoots/            /our-menu/
/our-menu/drinks/         /offers/ (301 → seasonal)  /honeymoon-packages-beach-resort/
/valentine/ /easter2026/ /christmas/ /summer2026/ /independenceday/ /childrensday/
/gallery/                 /blog/                     /blog/<9 posts>
/ziba-story/              /ziba-story/resort-policies-house-rules/ (linked as "Privacy Policy")
/contact/                 /shop/ /product/* /my-account/ (WooCommerce, unused by the journey)
```

Room detail URLs are split between two path shapes: `/rooms/<slug>/` for six rooms and `/<slug>/` for four (`ziba-black`, `beach-facing-connecting-room`, `beach-facing-family-room-full-view`, `overwater-terrace-room`). **observed** (footer, sitemap and room pages disagree).

Template groups:

| Template | Pages |
| --- | --- |
| Landing | home |
| Listing | rooms, events, offers, blog, gallery |
| Detail | 10 rooms, 4 events, 9 articles, seasonal offer pages |
| Editorial | about/story, policies/house rules, contact |
| Menu | restaurant menu, drinks menu |
| Transaction | day pass, booking entry (`app.` subdomain), search availability, confirmation states |

The booking journey leaves the main site: every "BOOK NOW", "BOOK ROOM" and "BOOK YOUR ESCAPE" control links to `https://app.zibabeachresort.com/book-now` (same tab, no `target`). **observed**

## 2. Page templates — section order

### Home
1. Full-bleed hero photo, small eyebrow label, large italic display headline, one primary button. No `h1` exists; the headline is an `h2`. **observed**
2. Intro: display heading, two-paragraph welcome text, three selling points (award claim, location, concierge), "Discover Our Story" link, embedded YouTube video.
3. Review band on black: Google score with review count, Booking.com score, Tripadvisor score.
4. Three route cards labelled DISCOVER / EXPERIENCE / OUR MENU (text over imagery).
5. "Our accommodation": centred section label + intro, horizontal carousel of room cards (7 slides; the DOM repeats slides so 10+ headings appear).
6. "Our facilities": four-up image carousel with labels (games room, kids playground, pools, restaurant & bar, cinema, spa, gym, firepit, conference room, lagoon pool, kids club).
7. "The Ziba experience": intro text and three cards — Offers, Retreat, Events.
8. "Experience the magic" heading above an Instagram post strip (live embed with several post tiles).
9. Footer: room links (mixed path shapes), social icons, day pass/overnight links, Rooms/Offers/Blog, address, two phone numbers, email, © line and "Privacy Policy" link.

This maps to BUILD.md's required nine home sections with two additions: the embedded video (placed after the intro) and a live Instagram embed instead of a local photo strip.

### Rooms list
Hero photo + italic display headline + "Book Now" button; section label "OUR ROOMS" with rule + intro; card grid (2 up desktop, 1 up mobile) of room image, split-line room name and "See Room" link; footer. **observed**

### Room detail
Full-bleed hero with room name and "BOOK ROOM" button; two-column overview: "OVERVIEW" rule label + description on the left, icon spec list on the right (size in m², occupancy phrasing, bed, view/outdoor space, "from ₦… / night"); "Amenities & Services" checklist; "other rooms & suites" carousel; footer. No availability form or date picker on the page; "BOOK ROOM" links to the app with `?room=<slug>`. **observed** (`/rooms/beach-facing-room/`: 19 m², up to 3 guests, one king bed, balcony with pool/beach view, price shown as "from ₦202,000 / night").

### Day pass
Hero + headline; rates block with two named tiers (ticket-only and a plus tier); "What your day pass covers" inclusion grid (entrance, cinema slot, pools, playground, fire pit, games room, cabanas, beachfront); guiding policies; group bookings/celebrations block; footer. Purchase happens on the app subdomain. **observed**

### Booking entry (`app.zibabeachresort.com/book-now`)
Two option cards — "Overnight stay" and "Day pass" — each with "Book My Stay" / "Plan My Stay" actions, then "Our Rooms" and "Quick Links" footer sections. This is the target of every BOOK NOW control and the closest thing to the site's "book now popup". **observed**

### Experiences / Activities
Hero + italic headline; intro line; alternating image/text blocks for individual experiences (floating breakfast, beachside picnic, romantic dinner, massages, horse riding, quad bike, paint and chill, flying dress, floating movie, hand casting, kite flying); "ACTIVITIES" pointer block; footer. Activities page repeats the same template with its own items. **observed**

### Events index and event detail
Index: hero + italic headline; intro; four event cards (team bonding, celebrations, weddings, shoots); footer. Detail: hero with event name; intro narrative; alternating galleries/feature blocks; a call-to-action card that opens a modal "Event Quote Request" form (first/last name, email, phone, event-type radios, date, …) promising a quote within 48 hours; footer. **observed**

### Menus
Hero image per meal period; section titles (Breakfast, Lunch/Dinner, Kid's Menu, Vegetarian, Jolly Menu, Day-pass Plus menu); item cards with serif italic item name, muted naira price and description; drinks page repeats the pattern with non-alcoholic and alcoholic groups (soft drinks, juices, coffee, milkshakes, mocktails, beers, shots, cocktails, wine, vodka, whisky, cognac). **observed**

### Offers / seasonal
`/offers/` returns a 301 to the current seasonal page (`honeymoon-packages-beach-resort` at capture time). Seasonal template: hero + headline; intro; package cards with images and "book" links to the app; gallery; footer. **observed**

### Gallery
Hero photo + italic title; masonry grid of 27 images; lightbox overlay (see interactions); footer. **observed**

### Blog list and article
List: `h1 Blog`; vertical stack of large image cards with `h2` post titles. Article: `h1` title, lead image, long-form `h2` sections, FAQ as plain headings (no accordion), "Book …" CTA, related posts; footer. **observed**

### About, policies, contact
About: hero, `h1 "THE RESORT"`, intro, room-type highlights, facilities grid, values/experience blocks, footer. Policies: `h1 GENERAL POLICIES` plus a second `h1` cancellation policy, long text, no accordions. Contact: hero + italic headline, `h1 CONTACT US`, contact details beside a form, footer. **observed**

## 3. Layout system

- **Container**: boxed content with a 1440 px maximum and narrower variants at 1024 px and 767 px breakpoints. **observed** (Elementor kit tokens: `--container-max-width:1440px|1024px|767px`; media queries at 1024 and 767).
- **Rhythm**: alternating full-bleed image bands, white sections and a near-black review band; section padding is generous (roughly 96–120 px desktop, 56–72 px mobile) with centred section headings and a short intro paragraph. **inferred** from screenshots.
- **Grids**: two-up room cards; four-up facility strip (carousel); masonry gallery; two-column overview (text | specs); single-column article text with wide images. **observed**.
- **Header**: full-width bar, logo centred, hamburger left, BOOK NOW pill right; transparent over the hero, solid brand blue once the page scrolls or on inner pages (`scroll-nav` variant). **observed** (markup + screenshots).
- **Footer**: four columns (rooms, quick links, contact, social) over a dark photographic/black surface. **observed**.

## 4. Type scale

From the Elementor global kit **observed** (`post-9.css`):

| Role | Family | Size | Other |
| --- | --- | --- | --- |
| Display / primary | Playfair Display | 60 / 70 / 100 px | italic, weight 300, line-height 1em |
| Hero variant | Playfair Display | 45 / 85 / 145 px | italic, line-height 50/100/172 px |
| Section label | Poppins | 22 / 24 px | uppercase, weight 300 |
| Body | Poppins | 14 / 16 px | weight 400, line-height 24 px, tracking −0.03 px |
| Accent/nav | Playfair Display | 14 / 16 / 18 px | weight 300, tracking 0.45 px |
| Menu item name | Playfair Display | 22 / 28 / 48 px | italic |

Observed hierarchy: italic serif display for emotional headlines; uppercase lightweight sans for section labels and navigation; sans body at 14–16 px. Room/menu prices are rendered inside the display serif at reduced opacity.

## 5. Colour roles

Roles only (values recorded for contrast analysis, not for reuse) **observed**:

| Role | Notes |
| --- | --- |
| Canvas | white surfaces; occasional very light grey section |
| Ink | near-black text; white text over photography and the black review band |
| Brand blue | header bar and primary buttons; also the logo wordmark |
| Accent teal | links, small labels, hover states |
| Secondary blue/navy | headings and supporting text in some sections |
| Muted | disabled/inactive nav items, secondary price text, dividers |

Logo, photographic palette and wordmark are Ziba's identity and are not used in the Hillsview build.

## 6. Interactions

- **Overlay menu** (`popup` 17): tapping the hamburger opens a full-screen menu over a photograph; items are Home, Rooms, Day Pass, About Us, Experiences, Menu, Events, Offers, Blog, Gallery, Contact; groups with children show a chevron and expand into inline sub-items (mobile tap on "Menu" expanded Restaurant Menu and Drinks Menu); a close × sits top right; the overlay scrolls when content exceeds the viewport. Desktop shows the same overlay; one submenu expanded on click, the rest are hover-driven. **observed** (mobile + desktop captures).
- **BOOK NOW**: not an on-site dialog — a link to the app subdomain landing page with "Overnight stay" and "Day pass" cards. No on-site date picker exists; "BOOK ROOM" adds `?room=<slug>`. **observed** (hrefs, zero forms on room pages).
- **Carousels**: Swiper-based; rooms carousel shows ~2.2 cards with overlaid prev/next arrows and no visible pagination; facilities strip shows 4 of 11 with an edge next arrow; room-detail "other rooms" carousel repeats the pattern. No autoplay observed. **observed** (controls and after-click state); autoplay absence is **inferred**.
- **Gallery lightbox**: overlay with `1 / 27` counter, close/share/zoom controls, prev/next arrows, caption line at the bottom; page remains visible dimmed behind. Escape closes (`Close (Esc)` is the close control's accessible name). **observed**.
- **Event quote popup**: centred modal over a dim backdrop with a FluentForm quote request (names, email, phone, event-type radio group, date and further fields) and a 48-hour response note; close ×. Nothing was submitted. **observed**.
- **Reviews**: third-party rating widgets (Google review count, Booking.com, Tripadvisor). **observed**. Live analytics and advertising scripts (Google Tag Manager/gtag, Facebook pixel) and an Instagram embed are present; none of it is replicated. **observed**.
- **Cookie banner**: a cookie/consent integration script is loaded; no banner became visible in reduced-motion desktop/mobile captures. **observed** (script presence); banner behaviour **unknown**.

## 7. Mobile differences (390 px)

- Same single-column stack; header keeps hamburger + centred logo + BOOK NOW pill at ~80 px height, pinned to the top rather than a bottom bar. **observed**.
- Hero display text shrinks to roughly 40–46 px and wraps to 4–5 lines; buttons become full-width blocks inside the hero. **observed**.
- Rooms list becomes one column; carousels show one card plus a peek; facilities labels stay under images. **observed**.
- Menu cards are full width with the loading state visible on first paint (spinner inside item cards). **observed**.
- Overlay menu expands sub-items inline and pushes the list below the fold; the phone number and email collapse into the footer only. **observed**.
- No thumb-reach booking bar on mobile; BOOK NOW sits top-right. **observed**.

## 8. Weaknesses worth fixing (our judgement)

1. **Booking handoff**: the primary conversion leaves the site for a bare app subdomain with no dates/room context pre-filled beyond `?room=`; the site never shows availability itself. *(observed)*
2. **Navigation labels leak SEO titles**: the Menu submenu item is labelled "Restaurant Menu | Ziba Beach Resort". *(observed)*
3. **Inconsistent room URLs**: six rooms under `/rooms/…`, four at root level; footer and sitemap disagree. *(observed)*
4. **`/offers/` 301s to one seasonal page**, so there is no stable offers index. *(observed)*
5. **No standalone privacy policy**: "Privacy Policy" links to the house-rules page. *(observed)*
6. **Heading semantics**: home has no `h1`; several pages have multiple `h1`s; carousels duplicate `h3`s for the same rooms. *(observed)*
7. **Images without alt text**: e.g. 15 of 15 images on the About page, 7 of 31 on the home page. *(observed)*
8. **Weight**: home ships 64 stylesheets and 84 script tags, 190 KB of HTML — heavy for a small brochure site. *(observed)*
9. **Mobile conversion**: no sticky bottom booking control; the top-right pill is outside easy thumb reach. *(observed)*
10. **Menu first paint**: item cards render a loader spinner before content. *(observed)*
11. **No on-page availability or date validation**: an invalid visit date can only fail in the external app. *(inferred from absent on-site form)*
12. **Modal-first event enquiries**: the only event CTA is a popup form that promises a 48-hour reply and has no fallback link. *(observed)*

## 9. Evidence index

- `docs/teardown-evidence/<page>-<viewport>.json` — full REA scenario Evidence (steps, DOM, accessibility, screenshots).
- `docs/captures/<page>/<viewport>/` — deduplicated screenshots in scroll order.
- `docs/teardown-evidence/summaries/<page>-<viewport>.md` — headings, section list, header/footer/body links, image-alt counts.
- `docs/teardown-evidence/summaries/*-a11y.txt` — accessibility outlines, including the interaction captures.
- `docs/teardown-evidence/css/` — Elementor global kit and header/footer stylesheets used for the type scale and colour roles.
- `tools/rea/gen_scenarios.py`, `tools/rea/gen_interactions.py`, `tools/rea/capture.sh`, `tools/rea/extract.py` — reproducible capture pipeline.
