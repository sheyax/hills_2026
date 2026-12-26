# Hillsview Apartment

Website and editor for Hillsview Apartment. The public site is Astro 7 (prerendered pages on Netlify); staff edit content in Sanity Studio; drafts preview on a separate server-rendered URL.

## What staff can edit

Rooms and prices, contact details, amenities, nearby places, the announcement bar, and pages made of sections (hero, text and photo, room list, amenities, gallery, offer, FAQ, location, contact). Home and Contact are fixed and cannot be deleted. See [STAFF-GUIDE.md](STAFF-GUIDE.md).

Only facts approved in `hillsview-info.md` are imported at the start. Rooms, amenities, prices, phone and address begin empty or unset until the owner fills them in.

## Repo layout

| Path | Purpose |
| --- | --- |
| `site/` | Astro site: prerendered pages, Sanity data layer, preview endpoints |
| `studio/` | Sanity Studio: schemas, editor home, validation, delete guards |
| `templates/` | The earlier static prototype pages, kept out of the build |
| `scripts/` | Built-site link and fact checks |
| `.github/workflows/content-backup.yml` | Weekly Sanity export |
| `docs/teardown.md` | Reference-site research, not a fact source |

## Setup (developer)

Requires Node 24 (this machine uses the portable copy in `tools/node24/node`; Netlify sets `NODE_VERSION=24`).

1. **Create the Sanity project**

   ```bash
   cd studio
   npx sanity login
   npx sanity projects create "Hillsview Apartment" --dataset production --dataset-visibility public --json
   npx sanity tokens create "Site editor" --project <projectId> --role=editor --json
   npx sanity tokens create "Site production" --project <projectId> --role=viewer-published --json
   ```

   Copy `.env.example` to `.env` in `studio/` and `site/` and fill in the project id, dataset and tokens. Keep `.env` out of git.

2. **Import the approved starting content**

   ```bash
   cd site
   SANITY_WRITE_TOKEN=... npm run import:content
   ```

   The script only creates documents that do not exist, and imports only `Publish = yes` facts (name, area, setting, Instagram, Facebook). No rooms, prices, phone, email or address.

3. **Build the site**

   ```bash
   cd site
   npm install
   npm run build
   ```

4. **Deploy the Studio**

   ```bash
   cd studio
   SANITY_STUDIO_HOST=hillsview-apartment npx sanity deploy
   ```

   Invite staff from the Sanity project members page. Free-plan seats are all administrators.

## Netlify deployment

Two Netlify sites from the same repository:

- **Production**: branch `main`, base directory `site`, build `npm run build`. Pages are prerendered; `/api/preview/*` exists but returns 404 here.
- **Preview**: the same repo, base directory `site`, build command `npm run build:preview`, environment `PREVIEW=true`, `SANITY_READ_TOKEN` (viewer token) and `SANITY_PREVIEW_SECRET`. The build copies `src` to a generated `.preview-src`, then renders pages on request and shows drafts to a browser holding the preview cookie.

Environment variables on both sites:

```
SANITY_PROJECT_ID
SANITY_DATASET=production
SANITY_API_VERSION=2026-01-01
SANITY_READ_TOKEN        # preview site only (viewer token)
SANITY_PREVIEW_SECRET    # preview site only; also SANITY_STUDIO_PREVIEW_SECRET in Studio
PREVIEW=false            # true on the preview site

Build commands: production `npm run build`, preview `npm run build:preview`.
```

In `studio/.env`, set:

```
SANITY_STUDIO_PREVIEW_URL=https://<preview-site>.netlify.app
SANITY_STUDIO_PREVIEW_SECRET=<same secret>
```

**Publishing**: create a Sanity webhook for published documents to the production Netlify build hook (published changes only; leave drafts out). A failed build leaves the previous deploy live and emails the Netlify admins. Record the measured rebuild time in `STAFF-GUIDE.md` after the first deploy.

**Preview**: the Studio Presentation tool points at the preview site. Drafts are read with a server-side token; the preview cookie is set through `/api/preview/enable` and cleared by `/api/preview/disable`.

## Backups

`.github/workflows/content-backup.yml` exports the dataset every Monday and keeps it as a 90-day GitHub Actions artifact. Secrets: `SANITY_AUTH_TOKEN`, `SANITY_PROJECT_ID`.

Restore (tested against a scratch dataset before trusting it):

```bash
cd studio
npx sanity datasets import ../backups/content-YYYY-MM-DD.tar.gz --dataset restore-test
# inspect restore-test, then delete it
npx sanity datasets delete restore-test
```

## Verification

```bash
cd site && npm run build && npx astro check
cd .. && node scripts/check-links.mjs
node scripts/check-facts.mjs          # no placeholder claims, no forms, every page noindex
node tools/observe/audit.mjs http://localhost:4321
node tools/observe/interactions.mjs http://localhost:4321
```

`noindex` stays on every page until the owner approves launch. Remove the robots meta in `site/src/layouts/Base.astro` and `site/public/robots.txt` at that point.

## Local preview of drafts

```bash
cd site
PREVIEW=true SANITY_READ_TOKEN=<viewer token> SANITY_PREVIEW_SECRET=<secret> npm run dev
```

Open `http://localhost:4322/api/preview/enable/?secret=<secret>&slug=/` once, then browse. Draft pages show a "Draft preview" badge.
