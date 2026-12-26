# Hillsview vs the reference site — comparison

Side-by-side review of the built site against the Phase 1 captures of the reference site (`docs/teardown.md`, `docs/captures/`, raw evidence in `docs/teardown-evidence/`). Screenshots of the new site are in `docs/site-captures/` (390 / 768 / 1440 per page). Content differs by design: this is an original resort with its own identity, copy, prices and placeholders.

## What matches structurally

| Area | Reference | Hillsview | Result |
| --- | --- | --- | --- |
| Header | Sticky bar, centred logo, hamburger left, BOOK NOW right; transparent over hero, solid on scroll | Sticky solid bar, hamburger left, wordmark, full nav, Book now right | Matched, with an always-solid bar to keep contrast predictable |
| Home flow | Hero → intro + three points → reviews → three routes → room carousel → facilities → offers/retreats/events → social strip → footer | Same order; room **grid with filters** instead of a carousel | Matched order; browser is a grid so all ten rooms are visible and keyboard-friendly |
| Rooms list | Hero, labels, 2-up cards | Hero, labels, 3-up (2-up tablet, 1-up phone) cards | Matched with a wider grid |
| Room detail | Full-bleed hero, "BOOK ROOM", overview + spec column, amenities, other rooms | Same, plus an always-visible price in the booking button and a spec card | Matched |
| Day pass | Hero, two tiers, inclusions, policies, groups | Same; tiers, included grid, notes, group link | Matched |
| Booking entry | External app landing with Overnight stay / Day pass | On-site dialog with two options, then validated demo forms and confirmation | Improved: journey stays on site |
| Experiences / activities | Alternating image/text blocks | Card grid of 8 add-ons + activities page with schedule table | Similar purpose, calmer layout |
| Menus | Meal sections, item name + price + description | Section list with dot leaders, prices right, section nav | Matched |
| Events | Index of four + detail template + enquiry form | Index of four + detail template + mailto enquiry | Matched minus the modal form |
| Offers | Seasonal landing that `/offers/` redirects to | Stable `/offers/` index with three packages | Fixed the redirect weakness |
| Gallery | Masonry + lightbox (27 images) | Grid + native `<dialog>` lightbox with counter/prev/next (12 images) | Matched behaviour, fewer images |
| Blog | List + article with FAQ headings | List + article template with related posts (3 posts) | Matched template, fewer posts |
| About / policies | Story page; policies page doubles as privacy | Story page; house-rules page; **standalone privacy page** | Fixed the missing privacy page |
| Contact | Hero + details + form | Hero + details + "what to ask" list + mailto/tel | No form (nothing to submit yet) |
| Mobile | Top-right BOOK NOW only | Sticky bottom bar "Book a stay / Day pass" plus header | Fixed thumb reach |

## Interaction parity

| Interaction | Reference | Hillsview | Status |
| --- | --- | --- | --- |
| Menu overlay | Full-screen photo overlay, submenus expand inline | Full-screen solid overlay, all destinations one tap, focus-trapped `<dialog>` | Same pattern, no photo backdrop |
| Book now | Link to external app | `<dialog>` with overnight/day-pass options → on-site forms | Intentional change |
| Room carousel | Swiper with arrows, duplicated DOM slides | Filter chips + guest select, no carousel | Intentional change (no duplicate content) |
| Gallery lightbox | Counter, prev/next, close, share/zoom | Counter, prev/next, close, Esc; no share/zoom | Mostly matched |
| Event enquiry | Modal FluentForm promising a 48-hour quote | `mailto:` with prefilled subject | Simpler, no fake submission |
| Carousels/autoplay | Facility strip and room carousel | CSS scroll-snap strips, no autoplay | Equivalent, lighter |
| Reviews | Live third-party score widgets | Explicitly empty, marked slot | Required by the brief |
| Analytics/embeds | GTM, Facebook pixel, Instagram embed, YouTube | None | Deliberate |

## Layout, type and colour compared

- **Grid**: reference uses a 1440 px boxed container with 1024/767 breakpoints. Hillsview uses a 1200 px container with breakpoints at 1080/1000/960/900/767/640/560 per component, keeping ~16 px gutters on phones. Sections use the same "image band → paper section → dark band" rhythm.
- **Type**: reference pairs italic Playfair Display display with Poppins body. Hillsview pairs Bricolage Grotesque display with Instrument Sans body, a fluid `clamp()` scale and uppercase eyebrow labels — deliberately not the cream/serif luxury template.
- **Colour roles**: reference = white/black, blue header, teal accent. Hillsview = foam paper, deep lagoon ink, lagoon teal, sun yellow CTAs, coral accents; dark sections use lagoon-900. Contrast checked to 4.5:1+ for text roles (Lighthouse accessibility 100 on audited pages).
- **Photography**: both make imagery the point; Hillsview uses abstract SVG placeholders, labelled in alt text, until real photography exists.

## Remaining differences (not defects)

1. No availability search or date-based pricing; the reference delegates that to its booking app.
2. Blog has 3 sample posts, gallery 12 images, menus 6 food / 7 drinks sections — counts are content choices, not template limits.
3. The room browser (filters) is on the home page; the rooms index shows the full grid without filters to keep that page simple.
4. Offers are three packages on one index rather than seasonal one-off pages.
5. Event enquiries open the visitor's email client; there is no server-side form.
6. Placeholder imagery is abstract, labelled as a placeholder in its alt text, and clearly not photography; a swap guide is in `README.md`.
7. No live Instagram feed, video embed or cookie/analytics scripts (all deliberate; the reference uses them).
8. The mobile bottom booking bar is an addition; the reference keeps booking top-right only.
9. Contact page has no form because the demo has nothing to submit; email and phone are placeholders.

## Verification results

- `npm run build` in `site/`: 35 static pages, no errors; `astro check`: 0 errors/warnings (45 files).
- Internal link check (`scripts/check-links.mjs`): 35 pages, 0 broken links or assets.
- Lighthouse mobile (headless Chrome, `--no-proxy-server`), final build: home 100 performance / 100 accessibility / 100 best practices / 100 SEO; rooms 99 / 100 / 100 / 100; room detail 99 / 100 / 100 / 100; day pass 100 / 100 / 100 / 100; booking 100 / 100 / 100 / 100; food menu 100 / 100 / 100 / 100.
- Responsive audit (`tools/observe/audit.mjs`, 17 pages × 390/768/1440 = 51 checks): 0 pages with horizontal scrolling; screenshots in `docs/site-captures/`.
- Functional checks (`tools/observe/interactions.mjs`, 8 checks): book dialog, nav dialog, room filters, booking validation + confirmation, room deep-link preselection, day-pass confirmation, gallery lightbox, and dialog focus all pass.
- Manual keyboard pass: skip link, visible focus ring, dialogs trap focus and close with Esc, form errors are announced via the live status region and focus the first invalid field.

Unverified: real-device testing, screen-reader walkthroughs beyond Lighthouse's automated checks, and real-booking-service integration (none exists).
