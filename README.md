# Bihar Museum — A Living Civilisation

An independent, bilingual digital heritage concept built in React + Vite. It is not an official museum service.

## Run

- `npm install`
- `npm run dev`
- `npm run build` for production output in `dist`
- `npm run preview -- --port 4173` to inspect the production build

SPA hosting must rewrite non-asset requests to `index.html` so direct page URLs work.

## Implemented

The illustrated homepage, bilingual editorial and utility pages, infographic studio, editorial workspace, 10 gallery details and four collection stories. The collection includes one individual object and three explicitly labelled collection group studies.

- Sticky mega menu, mobile menu, site search, breadcrumbs, related pages and complete footer
- English/Hindi content and persistent language preference
- GSAP scroll reveals and parallax, scroll-driven historical chapters and Framer Motion transitions. Wheel and touch scrolling stay native; route navigation resets position and browser Back restores it.
- D3 period comparison, selectable history eras, three-generation Mauryan succession diagram
- Interactive Bihar site locator and a Mauryan political-centre map on a local Natural Earth coastline
- Collection title search, material filtering and bounded photographic zoom
- Cultural atlas with original, clearly labelled illustrative motifs
- Gallery connections diagram, suggested routes, individual gallery introductions and a photographic walkthrough
- Nalanda WebGL teaching model with orbit/zoom, selectable annotations and raised/low-wall views
- Children's quiz, English/Hindi downloadable learning worksheet
- Visit-date Monday check, interest-based route planner and official visitor links
- Route-specific document titles/descriptions, keyboard controls, reduced-motion support and accessibility checks

## Evidence and limits

Historical dates are approximate period guides. The Yakshi's dating is described as debated. Collection counts and unsupported historical statistics are intentionally omitted.

The gallery diagram is thematic, not a surveyed floor plan. The walkthrough is photographic, not 360 degrees. Nalanda is a schematic teaching model, not a surveyed reconstruction or an artefact scan. Political-centre connections are not verified travel routes or surveyed empire borders. Suvarnagiri's exact identification is explicitly marked uncertain. No real artefact 3D files were supplied.

Archived exhibition/event dates are labelled past programmes. Tickets, event registrations, live shop stock and payments are not integrated. Contact opens the visitor's email app. This site has no pretend newsletter submission or checkout.

## Sources and imagery

Source links are visible in the editorial pages. Museum photographs are stored locally as optimised WebP files. Rights remain with their owners; museum review and publication permission are required before public use. This project does not claim an image licence from mere source availability.

- Bihar Museum: https://www.biharmuseum.org/about/
- Collections/gallery descriptions: https://www.biharmuseum.org/collection/
- Visitor information: https://www.biharmuseum.org/visit/
- Didarganj Yakshi: https://biharmuseum.in/didarganj-yakshi/
- Nalanda: https://whc.unesco.org/en/list/1502
- Mauryan chronology: https://www.metmuseum.org/essays/mauryan-empire-ca-323-185-b-c
- Political centres: Delhi Directorate of Education, History support material, https://edustud.nic.in/edu/SupportMaterial202324/12/12_history_eng_sm_2024.pdf
- Cultural context: https://biharfoundation.bihar.gov.in/know-your-bihar/art-culture/art-crafts
- Coastline: Natural Earth 1:110m land, public domain; nvkelso/natural-earth-vector geojson/ne_110m_land.geojson
- Original cultural pattern diagrams are illustrative teaching graphics, not attributed traditional artworks.

## Validation

- `npm run build`
- Start preview on port 4173, then `npx playwright test`
- `python -m unittest backend.test_api -v`

Browser checks cover desktop/mobile routes, Hindi headings and overflow, search, filters, zoom, gallery routes, map controls, photo selection, quizzes, visit planning, the 3D teaching scene and automated WCAG A/AA checks on representative pages. Automated checks do not replace a human accessibility or museum scholarship review.

## Reference redesign and CMS foundation

The new homepage follows the supplied illustration reference: ivory/terracotta design system, Buddha and ruins artwork, geographic Bihar SVG, five heritage highlights and illustrated timeline. Extended bilingual pages cover heritage sites, cultural traditions, collection categories, visitor information and institutional topics. The atlas includes six sites. Audio guides offer device-generated English/Hindi narration with transcripts.

### Configure editorial management

The bundled frontend works without the API. `/admin` provides role-based sign-in, bilingual editing, structured JSON fields, drafts, administrator publishing and revision history.

1. Install Python dependencies: `pip install -r backend/requirements.txt`.
2. Configure a server-only PostgreSQL `DATABASE_URL`.
3. Set different `MUSEUM_ADMIN_PASSWORD` and `MUSEUM_EDITOR_PASSWORD` secrets, each at least 24 characters. No default credentials exist.
4. Run `npm run content:export`, then `python -m backend.seed`. All imported records are drafts; existing records are preserved.
5. Start `python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000`. Vite proxies `/api` to that service.
6. Production needs an HTTPS same-origin reverse proxy. Session cookies are Secure, HttpOnly and SameSite Strict. For local HTTP only, set `MUSEUM_INSECURE_LOCAL_COOKIE=1`.
7. Set `VITE_CONTENT_API=1` and restart/rebuild Vite to load published page/visitor records into frontend routes. Reload after publication. Other content types can be managed and exposed through the catalogue API; their collection-specific frontend integration remains a foundation.

Public endpoints: `/api/health`, `/api/catalogue`, localized `/api/content` and `/api/content/{slug}`. Admin endpoints under `/api/admin`: `/login`, `/session`, `/logout`, `/content`, `/revisions/{slug}`. Writes require a same-origin header. Sessions expire after eight hours. Server permissions protect publication; revision checks reject stale edits.

Validated using SQLite, FastAPI TestClient and a real browser: login, role permissions, draft saving, revision history and logout. A live PostgreSQL service was not available. Institutional deployment still needs database migrations/backups, named accounts or SSO, shared rate limiting, monitoring and operational configuration. The current login rate limit is per process. Never expose server secrets through Vite environment variables.

### Verification

- `npm run build`
- `python -m unittest backend.test_api backend.test_editorial`
- Start Vite or preview on port 4173, then `npm test`; set `MUSEUM_TEST_URL` to override.
- `node scripts/check-heritage.mjs` captures desktop/mobile pages after scrolling through lazy-loaded imagery.
- `scripts/check-editorial.mjs` uses `MUSEUM_BROWSER_TEST_PASSWORD` and creates a test draft. Use only with a local test database.

The original cinematic tests describe the former video homepage. Heritage tests validate the new illustrated experience, bilingual navigation, atlas controls, desktop/mobile route layouts and representative WCAG A/AA checks.

### Asset provenance

The built-in imagegen tool generated `public/images/heritage-illustration.webp` and `public/images/timeline-vignettes.webp`. Prompt summary: antique watercolor/engraved motifs on warm ivory; sandstone Buddha, Nalanda-inspired ruins and sage river landscape; five interpretative vignettes of ruins, stupa, ruler and Buddha sculpture forms. No UI, lettering or website screenshots. They are labelled artistic interpretations, not authenticated portraits or museum photographs. The original hero PNG is retained alongside the optimized WebP.

`public/bihar-boundary.geojson` is from datta07/INDIAN-SHAPEFILES, `STATES/BIHAR/BIHAR_STATE.geojson`, with MIT licence retained in `public/bihar-boundary-LICENSE.txt`. Coordinates are rounded to four decimals; D3 ring orientation is normalized. This is a modern boundary, with approximate river/site coordinates, not an ancient empire map.

Visitor information and recent archive programme references were checked against the official museum site on 20 December 2026. Bodh Gaya source: https://whc.unesco.org/en/list/1056/.

The site uses real components, SVG, CSS and separate illustration assets. Museum content review, photography permissions, human accessibility review and production infrastructure remain necessary. No surveyed floor plan, artefact scans, ticket processor or email provider was supplied; educational experiences and official service links are used where appropriate.
## The Living Heritage Frame

Reusable artwork components live in `src/components/heritage`, with the layered parchment, placement and responsive rules in `src/styles/heritage-artwork.css`. Route themes select restrained decorations appropriate to sculpture, archaeology, imperial history, learning, regional culture, architecture, research or visitor information. Mithila figure artwork is not reused as Manjusha or Sujani artwork.

The video hero remains uncropped. A poster extracted from the supplied video replaces its initial black frame while playback is paused. The Yakshi signature feature now follows the heritage highlights, before the seven-chapter illustrated journey. The journey supports mouse dragging, native touch scrolling, keyboard navigation, chapter indicators and previous/next controls. Its broad history is explicitly distinguished from the museum gallery chronology.

All purely decorative layers are hidden from assistive technology and cannot intercept pointer events. Clipping is limited to decorative layers, preserving menus and sticky content. Reduced motion disables decorative animation. Source/licence information and the image-generation prompt are recorded in `public/assets/heritage/manifest.json` and `public/assets/heritage/PROVENANCE.md`.

Native wheel/touch scrolling replaces the competing smooth-scroll engines. Route changes reset instantly, hash links respect the header, browser Back restores the previous position, and the mobile drawer restores its old position only when staying on the same route. Header controls have stable hit areas and the header no longer changes height during a tap.

`npm test` includes the new interaction and artwork regressions. `node scripts/check-heritage-frame.mjs` captures the homepage/timeline at 1664, 1280, 1024, 768 and 390 pixels, plus representative inner-page screenshots under `artifacts/`.
