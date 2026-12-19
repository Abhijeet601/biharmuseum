# Bihar Museum - The past is present

An independent, bilingual digital heritage concept built in React + Vite. It is not an official museum service.

## Run

- `npm install`
- `npm run dev`
- `npm run build` for production output in `dist`
- `npm run preview -- --port 4173` to inspect the production build

SPA hosting must rewrite non-asset requests to `index.html` so direct page URLs work.

## Implemented

42 routable views: home, 26 editorial and utility pages, infographic studio, 10 gallery details and four collection stories. The collection includes one individual object and three explicitly labelled collection group studies.

- Sticky mega menu, mobile menu, site search, breadcrumbs, related pages and complete footer
- English/Hindi content and persistent language preference
- Architectural photograph selector, GSAP scroll reveals and parallax, scroll-driven historical chapters, Framer Motion transitions and Lenis scrolling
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

## Optional future content API

The frontend intentionally uses bundled editorial data. It does not depend on the API or claim a live PostgreSQL integration.

1. Create a Python virtual environment and `pip install -r backend/requirements.txt`.
2. Set `DATABASE_URL` to a PostgreSQL URL such as `postgresql+psycopg://USER:PASSWORD@HOST:5432/museum` using your own credentials.
3. Run `node scripts/export-content.mjs` to create draft records.
4. Run `python -m backend.seed` to create the content table and import drafts.
5. After curatorial approval, publish approved records in the database. All seeds are unpublished by default.
6. Run `python -m uvicorn backend.app:app --reload` and inspect `/docs`.

Read-only endpoints: `/api/health`, `/api/content?locale=hi&kind=page&q=...`, `/api/content/{slug}`. No database configuration returns 503 for content requests. Local tests use SQLite to exercise publication, translation, search and validation logic. A real PostgreSQL service was not available for integration testing. Add migrations, a separately authenticated publishing workflow and indexed PostgreSQL search before production use. Do not expose database credentials to the Vite frontend.
