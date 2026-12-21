<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# WorkNest


> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by Manav Tyagi. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Designed and built by Manav Tyagi.

> **Skills:** managed from the central book `MP-Design-Rull-Book` — the source of truth for every skill. Don't edit `skills/` here; update the book and run `node scripts/sync-skills.mjs --apply`.

A fresh redesign of the reference co-working landing page (structure kept the same, brand + design fully new — **WorkNest** instead of Bollco), polished with the installed design skills below.

## Portfolio screenshots

![Home hero with animated slider, mega menu and search widget](docs/screenshots/home.png)

![Space detail page with gallery, workspaces and booking panel](docs/screenshots/detail.png)

![Login and sign-up page](docs/screenshots/auth.png)

![Profile page with bookings](docs/screenshots/profile.png)

![Download app section with phone mockup](docs/screenshots/download-app.png)

![Mobile web app (worknest-app) home screen](docs/screenshots/app.png)

![App space-type carousel and spaces picked for you](docs/screenshots/app-spaces.png)

![App Find your space search sheet](docs/screenshots/app-search.png)

![App space detail screen](docs/screenshots/app-detail.png)

![App Nearby spaces map](docs/screenshots/app-nearby.png)

**Highlights:** responsive marketing site with an animated hero slider (headings change per slide, shrink-on-scroll), a Workspaces mega menu, and a live-map trending section · a complete booking flow — search → space detail (gallery lightbox, team-size plans, pass pricing) → date/time/duration popup with custom calendar → add-ons step → locked final checking → payment with both success and decline paths → booking confirmation, profile booking cards and a dedicated booking detail page · demo auth (login/sign-up page, auto-login on payment, profile with stats) · a shared Download App component and a full-width footer with subscribe form and curved coworking photo · an installable mobile web app (PWA) in `../worknest-app/` sharing the same login/bookings data.

**Tech:** vanilla HTML/CSS/JS with no build step · Fraunces + Plus Jakarta Sans · design-token system (pine/teal/amber on cream) · OpenStreetMap embeds · `localStorage` demo data layer (swap for a REST API in production) · PWA manifest + service worker · Hallmark/Unslop design audits clean (0 FAIL / 0 WARN).

**Run everything (site + app on one origin so they share logins/bookings):**

```bash
cd "/Users/manavtyagi/Documents/Manav Folder/Projects"
python3 -m http.server 8000
# Website: http://localhost:8000/WorkNest/   App: http://localhost:8000/worknest-app/
```

## Structure (same as reference)
1. Header — logo, Home / About / Workspaces (mega menu), Login/Profile, Get a Callback
2. Hero — headline + tabbed search widget (Coworking / Clinic / Studio / Virtual / Warehouse, space, destination, pass)
3. Our Vision — “Crafting the Future of Work” + image card
4. Select Your Environment — Co-Working, Clinic, Studio, Modern Warehouse (wide), Virtual Office
5. Trending Workspaces — 4 priced cards + live map panel
6. FAQ — category sidebar (General / Membership / Booking / Support) + accordion
7. Testimonials — video-style cards with play buttons and slider dots
8. Footer — full-width dark pine panel (edge to edge on both sides, inner content capped at 1350px and centered) with a subtle starfield dot texture: brand + contact + square social buttons, Product/Resources link columns, a Company column with short text and an email **Subscribe** form (validated, toast confirmation), a pill legal bar with back-to-top button, and a curved coworking photo along the bottom edge, darkened and blended so it sits quietly in the footer (instead of a planet). Footer markup is single-sourced in `index.html` and spliced into `space-detail.html`

## Installed skills (`skills/` folder)

Load any skill by mentioning it in a prompt, e.g. `@hallmark redesign` or `@21st-ui-build`.

| Folder in `skills/` | Source repo | What it is | Status |
|---|---|---|---|
| `apple-design/` | dickwu/apple-design-skill | Apple HIG review/build skill (full HIG reference pages included) | Installed; principles applied (focus rings, contrast tokens, 44px targets, reduced motion) |
| `astryx/` | meta/astryx | Wrapper skill for Meta's Astryx React design system + CLI | Skill installed; CLI installed user-locally (see below). This project stays on its static stack per the skill's own rule for existing non-Astryx apps |
| `hallmark/` | Nutlope/hallmark | Anti-template design skill with a `sloplint` checker | Installed and run on this site — see audit below |
| `hairline-adopt/`, `hairline-create/` | lucasmarkes/hairline | Builds isometric line figures that respond to the pointer | Installed (with engine files). Not applied to the page yet: its flow starts by offering concepts for you to pick — give it an SVG or an object + gesture to begin |
| `unslop/` | heydamir/unslop | Removes AI-slop tells from UI (CC BY 4.0, credit kept in the skill) | Installed; audit pass applied (see below) |
| `21st-ai/`, `21st-cli-use/`, `21st-design-sync/`, `21st-registry/`, `21st-ui-build/`, `21st-ui-explore/`, `21st-ui-reference/`, `21st-ui-review/`, `21st-video/` | 21st-dev/magic-mcp | Nine skills for the 21st.dev component platform | Skills installed; CLI works via `npx -y @21st-dev/cli` |

Only each skill's own folder was copied (about 10 MB total) — not the full Astryx monorepo (704 MB) or Hallmark's site/eval folders.

### Astryx CLI
Installed with `npm i -g --prefix ~/.local @astryxdesign/cli` because the default global prefix is not writable on this machine. It lives at `~/.local/bin/astryx` (version 0.7.22, verified with `astryx search "button"`). If `astryx` is not found in a new shell, make sure `~/.local/bin` is on your `PATH`.

New skills and updates are added to `skills/` first, then synced into the main rule book, [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book).

## Skill audit applied to this site

**Hallmark** (`node skills/hallmark/scripts/sloplint.mjs index.html css/style.css --genre editorial`): 155 FAIL → **0 FAIL**.
Fixed: Hallmark stamp + waivers in `css/style.css`, every colour/font tokenised at `:root` (`color-mix` over tokens, no literals past the token block), `overflow-x: clip`, `prefers-reduced-motion` fallback, reveal hidden only under a `.js` class, focus rings via `outline`, nav underline animates `transform` not `width`, `minmax(0, 1fr)` image tracks, no italic/accent words in headings (one waived amber phrase in the hero), eyebrows and tracked-uppercase labels removed, arrow-glued labels and middle-dot meta removed, glyph icons replaced with SVG icons, hardcoded `#fff` tinted to `--snow`, hero copy shortened to 12 words.
Waived/dismissed on the record in the CSS stamp: invented demo metrics/testimonials and word count are inherited from the supplied reference structure (replace with real data before launch), placeholder photography, stock copyright line.

**Unslop** signs removed: pulsing map dot, hover image zooms, overshoot easings, emoji-style glyph tab icons, gold coin icon chips, glass blur panels, em dashes and “empowers” buzzword in copy.

**21st** (`npx -y @21st-dev/cli check index.html css/style.css`): placeholder `href="#"` social/legal links converted to real `<button>` elements. Remaining findings are `info` notices on the token definitions themselves.

**Apple Design / Astryx**: focus-visible rings, 44px touch targets, consistent spacing scale, tabular numbers, token discipline. Astryx components were not adopted because this is a static HTML/CSS/JS project (the Astryx skill says to keep an existing non-Astryx stack unless migrating to React is requested).

## Search to detail page flow
Searching on the home page (category tab + space type + destination + pass) redirects to `space-detail.html` with those choices in the URL, e.g. a Team Suite search in Gurugram opens “Team Suite at Golf Course Road, Gurugram”. Trending cards’ **View space** buttons go to the same page for that property. The detail page shows:
- **Reference-based layout, WorkNest design** (modelled on the supplied Bollco detail page): verified pill + rating + share button, title, description, address chip and starting-from price beside a photo collage gallery (featured photo with a property-name caption that swaps with clicked collage cells, last cell labelled “More photos”, plus quick-fact cards for floors, availability and lease terms)
- **Available workspaces in this location:** workspace-type tabs (Open Desk, Private Cabin, Meeting Room, Team Suite for coworking; equivalent types for other categories) with selectable variant rows — capacity (including 4 to 10, 11 to 25 and 25 or more people for Team Suite), Available/tag pills, WiFi/coffee/printing features, per-day and per-month prices, and a Selected state. **When arriving from the home search, the searched type is the main entry point:** a “Your search” chip bar (space, city, pass, with a Change search link back to the home widget) appears, only that one type’s tab and variants are shown, and the page auto-scrolls to the results; direct visits and trending-card links (no space in the URL) show all tabs as before. Home labels are aliased to detail types (Hot Desk → Open Desk, Dedicated Desk → Private Cabin, Packing & Dispatch → Packing and Dispatch, and similar)
- **Booking panel (dark pine, sticky, amber accents):** space type, pass tabs (Hourly / Day / Weekly / Monthly / Quarterly, pre-selected from the home search), a live billing summary (plan, date, time, duration, booking type, amount, ₹500 service fee, 18% GST, total), a terms checkbox enabling the **Make Payment** button, and a phone help line. Date/time/duration fields open a full **booking popup** (date input with Today/Tomorrow/Next Monday chips, 12 time slots, duration plans with 5/10/15% savings at 3/6/12 months)
- **Checkout flow after date/time confirmation:** everything below “Available workspaces” (Why choose, Comfort, Explore, Location, Similar spaces) is hidden and replaced by an **Add-ons & Equipment** step styled like the supplied reference: an “Optional” pill, category groups (Camera, Lighting, Audio… for studios; Meeting & AV, Furniture, Food & Coffee… for coworking; equivalent groups for clinic/virtual/warehouse) in one bordered list, each group showing “None selected”/“N selected” plus a **Change** pill that expands it into a 3-column grid of option cards with amber checkboxes and per-month prices feeding the total, then a locked **Final checking** step (only date/time editable via Edit buttons that bounce back through the addons screen; Back returns to addons, Back again restores the available-workspaces view). Payment has **both logics**: totals up to ₹50,000 show a **payment-confirmed popup** (booking ref, space, schedule, addons, total paid, location/map link) leading to a **booking confirmation card** with Get Directions and an **Edit booking** option back to plan selection; totals above ₹50,000 show a **payment-declined popup** with Try again / Back to plan selection
- **Why choose WorkNest** stat row, **All the comfort you need to focus** amenity tiles with per-amenity icons, an **Explore this space** photo with working zoom in/out controls and feature chips, and **Location and address** with nearby transit/parking/cafes/district rows, address chip, Get Directions button and a live OpenStreetMap embed of the exact location
- Property details table (floors, furnishing, availability, lease terms, hours, parking) under the workspace list
- **Similar spaces nearby:** other properties in the same category first, then other categories, each card showing the real distance from the current space (computed from coordinates), rating and per-day price, linking to its own detail page

Seven properties are wired up: Sohna Road and Golf Course Road (Gurugram), Connaught Place (Delhi), HITEC City (Hyderabad), Koramangala (Bengaluru), BKC (Mumbai) and Hinjewadi (Pune). Search destinations map to these, with Team Suite / Private Cabin searches in Gurugram opening the Golf Course Road flagship.

## Interactive bits
- Hero starts large and condenses as you scroll (top padding, headline size and widget spacing shrink over the first 480px, then expand again back at the top; static compact hero under reduced-motion)
- Hero background slider: 5 slides (one per space type) crossfade on an exact 5-second frame while the headline accent word and sub-copy change to match, with the active dot bar filling amber to show the 5 seconds elapsing (freezing while paused); arrows, bar dots and a 01/05 counter above the rating badge; pauses on hover, keyboard focus and hidden tabs, no autoplay under reduced-motion; search tabs and hero slides stay in sync both ways
- Search tabs swap the space options; submitting highlights the matching trending card and moves the map
- Clicking a trending card moves the embedded OpenStreetMap to that neighbourhood (Directions link updates too)
- Environment cards set the hero search tab and scroll you to it
- FAQ categories switch questions; accordion opens one at a time
- Testimonial slider also autoplays ("also playing") every 5s with a play/pause toggle; pauses on hover, keyboard focus and hidden tabs, starts paused under reduced-motion; arrows, dots and swipe reset the timer; the cards' play button opens the full story in a modal
- “Get a Callback” modal with validation and a success state

## Run it
No build step. Open `index.html`, or serve locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

- **Login + profile/bookings:** a confirmed payment automatically saves the booking and logs the user in (demo session in `localStorage`); the header Login button becomes the member’s avatar + first name on every page and leads to `profile.html`. The profile page shows the member card (avatar, name, email, phone, member-since, Log out), stats (bookings count, upcoming tours, total spent) and **My bookings** cards (workspace, property + ref, start date/time, duration, pass, addons, total paid, booked-on date, plus View space and View location links). Logged-out visitors get a validated login/create-account form instead; bookings persist across logout/login in the same browser

- **Booking detail page:** `booking-detail.html?ref=WN-…` (linked from profile booking cards, the app’s Bookings tab, and the confirmation card) shows a status hero (ref, booked-on, tour date/time, Confirmed chip), full booking details, addons with prices, the billing breakdown (workspace/addons/fee/GST/total — stored on the booking at payment time), a location map with Directions, and actions (View space, Edit booking back to the space page, Print details). Logged-out visitors get a login prompt; unknown refs get a not-found state

**Individual workspace pages:** `coworking.html` · `clinic.html` · `studio.html` · `virtual.html` · `warehouse.html` — one dedicated page per workspace type (own title/meta/OG tags and hero), all rendering the shared category template via `js/category.js` (`<body data-category="…">`). The mega menu, mobile menu and home “View dedicated page” links point to these files; the legacy `category.html?cat=coworking|clinic|studio|virtual|warehouse` URLs still work. **`all-coworking-spaces.html`** is the full coworking directory: every location offering coworking in one searchable/filterable/sortable grid (search by neighbourhood, city chips, price/rating sort), linked from the Coworking page’s spaces section.

Files: `index.html` · `space-detail.html` · `coworking.html` · `clinic.html` · `studio.html` · `virtual.html` · `warehouse.html` · `all-coworking-spaces.html` · `category.html` (legacy `?cat=` template) · `profile.html` · `booking-detail.html` · `auth.html` · `css/style.css` · `css/detail.css` · `css/profile.css` · `css/booking-detail.css` · `css/auth.css` · `css/category.css` · `css/download-app.css` · `js/script.js` · `js/detail.js` · `js/profile.js` · `js/booking-detail.js` · `js/category.js` · `js/auth.js` · `js/download-app.js` · `skills/` (15 installed skills) · mobile web app in sibling folder `../worknest-app/`

**Shared Download App component:** `js/download-app.js` injects one identical standalone section into a `<div data-download-app></div>` placeholder after `<main>` on every page (home, detail, profile), styled by `css/download-app.css` — a full-width white band with a faint grid background, “Get the #1 App for Modern Workspaces” heading with a soft amber glow behind the last words, an outlined Book a free tour button beside working App Store and Google Play badges, a real QR code image with trust proof, and a tilted phone mockup showing the real app home screen (`docs/screenshots/phone-home.png`) flanked by floating cards cropped from the app's space-type and search-sheet screens (`phone-spaces.png`, `phone-search.png`). Assets are cache-busted with `?v=5`. Edit the template in that one JS file to update it everywhere.

## Licences

This repository is **mixed-license and source-available** - it is not open source.
The root [`LICENSE`](LICENSE) is the primary project licence (PolyForm Noncommercial 1.0.0); other Manav
Portfolio licences apply only to the content types described below, and
third-party material always keeps its original licence.

| Licence | How it applies to this project | Details |
| --- | --- | --- |
| ManavPortfolio Proprietary | Screens, flows, branding and copy in this repository are Manav Portfolio property. Educational and inspirational viewing is welcome; copying, redistribution or commercial reuse requires prior written permission. | [licensing-proprietary](https://manavportfolio.in/licensing-proprietary.html) |
| PolyForm Noncommercial | The website/application code in this repository may be run, copied and modified for noncommercial purposes. Commercial use requires prior written permission. | [licensing-polyform](https://manavportfolio.in/licensing-polyform.html) |
| CC BY-NC 4.0 | Applies to Manav Tyagi's original skill instructions and prompt collections; imported third-party skills keep their own licences (see THIRD-PARTY-NOTICES.md). | [licensing-cc-by-nc](https://manavportfolio.in/licensing-cc-by-nc.html) |
| CC BY-NC-ND 4.0 | Reference only — applies to original illustrations if any are added to this repository. | [licensing-cc-by-nc-nd](https://manavportfolio.in/licensing-cc-by-nc-nd.html) |

- Imported skills, libraries, fonts, icons and images keep their upstream licences
  and attribution - see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
- Skills are synced from the central
  [Manav Design Rule Book](https://github.com/Manav9495/MP-Design-Rull-Book);
  see [`RULE-BOOK.md`](RULE-BOOK.md).

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

Copyright (c) 2026 Manav Tyagi · [manavportfolio.in](https://manavportfolio.in) · contact@manavportfolio.in

