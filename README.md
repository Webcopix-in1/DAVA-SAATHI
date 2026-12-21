# MDS DawaSaathi

A front-end-only demo that shows how a neighbourhood pharmacy could let customers discover the shop, search or request a medicine, send a prescription, and track a request — without building any real backend.

The repository contains **three independent web apps** (customer app, shop panel and admin panel). Each app owns its dependencies, build config, lockfile and scripts. Nothing is shared at runtime, and none of the apps link to one another.

> **Demo status:** everything in this repository is a fictional product demonstration. There is no server, database, authentication, messaging or payment integration, and no request ever leaves your browser. All shops, people, phone numbers, addresses, medicines, prices, requests and charts are invented sample data.

---

## What is in the demo

### Customer app (`apps/customer`)

A mobile-first PWA-style experience, designed around a QR code placed at a pharmacy counter.

| Screen | What it demonstrates |
| --- | --- |
| **Splash** | Logo animation, demo badge and a **Get Started** entry point. |
| **Pharmacy Home** (opened from a QR) | The QR pharmacy is the most prominent element: photo, name, address, opening hours, demo Open/Closed status, a "closes in" hint only when valid hours exist, optional owner photo/name and the two primary actions — **Find a medicine** ("Dawa dhoondo") and **Scan/send prescription** ("Parcha scan/bhejo") — placed directly under the chemist's name so they are visible without scrolling. **Find a medicine** is the single strongest-colour button; **Map** and **Call** sit below as quieter secondary actions. Tapping the owner row (photo, name, "View owner profile" hint and chevron) opens a **demo owner profile** sheet with a large photo and only owner-approved public demo details (name, role, demo label). A **reviews card** shows the average star rating, review count, the two latest demo reviews and a **See all reviews** button that opens the full reviews list. A separate nearby-open section and clearly marked demo data follow. |
| **Reviews** | Full list of fictional demo reviews (newest first) with average rating, star display, dates and a clear "demo review" label. Reviews written by the customer in this demo appear here and on Home; nothing is ever posted publicly. |
| **Medicine request** | A 3-step strip (Choose → Check details → Save request) keeps the flow clear. Suggestions show the medicine **name and strength** as text only, with no product photos; a manual name can also be typed. **Multiple medicines** can be added to one request, each with its own quantity stepper and a clear unit (tablet, strip, pack, bottle, sachet) that changes the plural label. Items can be removed individually. No price or availability is shown yet — a note explains that demo prices and the bill appear only after the demo shop says Available. Review shows the itemised list (name, strength, quantity, unit) and optional note, then saves the demo request. |
| **Prescription request** | Visible **Camera** and **Gallery** buttons (also reachable from the centre **Scan** button in the bottom navigation) open the phone camera or photo picker and show a local preview; three harmless demo sample photos are offered as an alternative. Every photo is labelled **"Local demo preview — not uploaded"**, with a note that it stays on the phone and is never uploaded or sent. Photos can be replaced or removed, then the request is reviewed and saved. Uploaded photos are kept only as a temporary object URL — never stored in `localStorage`. |
| **Confirmation / status** | Clearly titled **Demo request saved**, stating nothing was sent and the request exists only on this device. Shows a demo request number, a copyable summary, the itemised request and a **6-step tracker**: Request sent → Shop confirmed → Online payment → Preparing → Ready for pickup → Collected. Below it, preset **demo shop replies** (Available / Not available / Expected tomorrow) labelled as fictional. Only after **Available** does an itemised **demo bill** appear (shop-confirmed items, quantities, demo unit prices, total, "Demo preview — not a tax invoice") with an **"Online payment only"** note and the button **"Pay online to reserve for pickup"**. Not available / Expected tomorrow stop the tracker and show no bill or payment. After demo payment the reply is locked, the tracker shows **Preparing**, and a **"Demo: Shop marked it ready"** button moves it to **Ready for pickup** — only then a demo pickup code, non-scannable demo QR and the rule **"Pickup at shop · No home delivery"** appear, with **"Demo: Collected at shop"** moving it to **Collected**. **Ready for pickup** is never shown just because the shop said Available. |
| **Demo payment** | A separate, clearly labelled **Demo payment** screen with the banner **"Demo payment — no money charged"**, the demo amount, the itemised demo bill again, a decorative non-scannable sample QR marked "for display only", and a **"Complete demo payment"** button. Completing it shows a small check animation and the **Preparing** stage; no real money, QR, invoice or reservation is involved. |
| **Review after pickup** | A 1–5 star review form unlocks only when a request reaches **Collected**: stars fill in with a short stagger animation, an optional short comment (160 characters), validation if no stars are chosen, and a demo confirmation. The saved review appears on the same request, on Home's reviews card and in the full reviews list, marked as "You (demo)". It is never posted publicly. |
| **My Requests** | Fictional request history with All / Medicine / Prescription filters, per-request item summaries (name, strength, quantity, unit), status pills matching the tracker stage, a way to reopen any demo request, **Delete request**, and **Remove prescription preview** for requests that have one. |
| **Nearby Shops** | Fictional shop cards with distance, demo open state, hours and Map/Call links. The QR pharmacy is never replaced by the nearby list, and no live location is requested. |
| **Help** | Quick-tap FAQ chips (hours, medicine requests, status and payment, contacting the shop), a **preloaded preset-answer demo bot** explicitly labelled *AI nahi / Not AI*, and manual text entry. |

**Deleting things (demo only) with 60-second Undo**

- You can delete your own demo requests (from a request's confirmation screen or from My Requests), remove a prescription preview from a request, delete saved demo profile data, or delete the demo account (which clears the demo profile and all demo requests after a clear confirmation dialog).
- Every deletion shows a visible banner with a **live 60-second countdown**, a progress line and an **Undo** button. Undo restores the item in place; if you don't undo, the item is removed from the demo data. A second deletion replaces the previous Undo offer.
- Only your own local demo data can be deleted — never shop records or another customer's data. Nothing is deleted on a server because there is no server; the confirmation text says the changes are local and demo-only.

**Loading skeletons**

- On first load and after a refresh, each screen shows a lightweight **skeleton placeholder that matches that screen's layout** (header, cards, list rows, tracker, bottom navigation, etc.) — no spinner. Skeletons are marked `aria-busy` with a visually hidden "Loading demo data…" status and never remain once the screen is ready.
- The current screen is remembered for the browser session, so refreshing on e.g. Requests, Confirmation or Payment shows that screen's own skeleton and then restores the same screen (the "new request" hero is not re-shown).

**Navigation**

- A rounded, floating bottom navigation bar with five items: **Home**, **My Requests**, a prominent **centre scan/document button** ("Parcha scan") with a raised circular icon (not a plus) that opens the Prescription screen's Camera / Gallery choices, then **Nearby Shops** and **Help**. The active item is highlighted.
- The nav is hidden on form screens (medicine, prescription, confirmation, payment, reviews), and hides automatically while a text field is focused or the keyboard is open. Content has enough bottom padding that the nav never covers the last card or button.
- The main actions live on Home, not buried in a profile menu.
- A top-right avatar opens a side drawer with grouped headings: **Your profile** (optional name and phone, **Delete profile data**), **Preferences** (language, demo reminders, **Success sound** on/off), and **More** (help & privacy, reset demo, **Delete demo account**, Sign out).
- Browsing works without an account, and no login popup is forced.

**Demo QR behaviour**

The customer app reads a `pharmacy` query parameter to decide which fictional shop is shown as the QR pharmacy (default `sunrise`):

```
?pharmacy=sunrise     (default)
?pharmacy=greenleaf
?pharmacy=citycare
?pharmacy=wellbeing
?pharmacy=aaram
```

On GitHub Pages this becomes e.g. `/DAVA-SAATHI/customer/?pharmacy=greenleaf` (using your own repository name). Unknown or missing values fall back to Sunrise Pharmacy.

**Languages**

- `hi-Latn` — **Hinglish (Roman)**, the default. Natural Roman Hindi-English mix written in Latin script, set in Inter.
- `hi-IN` — हिन्दी, with Devanagari text set in Noto Sans Devanagari (bundled locally as a small woff2 so it still renders offline).
- `en-US` — English (US), with US spelling variants.

All interface copy lives in language files under `apps/customer/src/i18n/`, and the choice is remembered in `localStorage`. A previously stored `en-IN` value migrates to the Hinglish default.

**Profile menu**

- The top-right avatar opens a side drawer arranged in three named groups: **Your profile** (guest card, optional name/phone, delete profile data), **Preferences** (language, demo reminders, success sound) and **More** (help & privacy, reset demo, delete demo account, sign out).
- When the drawer can scroll further, a gradient fade, a thin scrollbar and a visible **"Swipe up for more"** pill appear; tapping the pill scrolls down and the cue disappears once the bottom is reached. The scroll area has extra bottom padding so the cue never sits over **Sign out** or the footnote.
- **Delete demo account** opens a confirmation dialog explaining that only the local demo profile and demo requests on this device are removed (no server file or real account) and that Undo lasts 60 seconds.

**Sound**

- **Settings → Sound → Success sound** is an optional on/off switch (on by default, remembered in `localStorage`). When on, a short, gentle two-note chime plays (Web Audio, no audio file) only after a customer action such as saving a request, completing demo payment, marking collected or submitting a review. It is never required to understand success, and failures to play are silently ignored.

**Look and feel**

- Warm cream background (`#f8f4ea`), pharmacy green and mint accents, rounded glass-effect cards, soft layered shadows and restrained blur. The main action, current status and next step are made visually prominent on each screen.
- Headings use **Plus Jakarta Sans**, Latin body text uses **Inter**, Hindi uses **Noto Sans Devanagari**, each with system fallbacks.
- Every interactive control is at least 44px tall on mobile (including the star buttons and the nav's centre scan button); primary buttons are full-width and stacked above secondary actions.
- Realistic pharmacy photography is used for shops, owners and sample prescriptions — no cartoon illustrations. Large images have reserved `width`/`height`, below-the-fold photos are lazily loaded and decoded asynchronously, and the hero photo is loaded eagerly.
- Motion is subtle and respects `prefers-reduced-motion`: light opacity/transform transitions on tap and screen change, a small success check animation, the star-fill stagger, and the tracker's current-step pulse. Cards do not animate one by one on scroll and no heavy blur filters are animated.
- **Keyboard and form usability:** focused fields scroll into view, the page can scroll while the keyboard is open, the bottom navigation is hidden and the toast moved while typing, inputs use appropriate mobile `type`, `inputMode`, `enterKeyHint` and `autoComplete`, and labels/validation messages stay visible without clipping. New controls (unit selects, compact steppers, delete buttons, stars, Undo) wrap instead of overflowing on 320px-wide screens.
- **Admin and shop panels:** desktop-style layouts that collapse to a single column on narrow screens; admin tables show a "Scroll sideways" hint on mobile so hidden columns are signposted.

### Shop panel (`apps/shop`)

A desktop-oriented panel for a fictional pharmacy owner:

- **Requests** — five seeded fictional requests with demo response buttons (Available / Not available / Expected tomorrow). The status updates locally and a toast reminds you that the customer app is not actually updated. A reset button restores the sample data.
- **Store profile** — edit the fictional shop profile with draft / discard / save, and preview the customer-facing card.
- **Shop QR** — a decorative, deterministic, **non-scannable** placeholder QR and an explanation of the `/customer/?pharmacy=sunrise` style link.

### Admin panel (`apps/admin`)

A read-only overview of the fictional network:

- **Overview** — stat cards, a 7-day demo bar chart, latest demo requests and a shop snapshot table.
- **Shops** — searchable table of the sample shops.
- **Demo requests** — request table with a status filter.

Every figure and row is invented sample data and is labelled as demo.

---

## Tech stack

- [React](https://react.dev/) 18 + [TypeScript](https://www.typescriptlang.org/) 5.6
- [Vite](https://vitejs.dev/) 5 for dev server and production builds
- Plain CSS with design tokens (no UI framework)
- No backend, no database, no analytics, no third-party runtime SDKs
- Google Fonts: Plus Jakarta Sans, Inter, Noto Sans Devanagari
- GitHub Actions + GitHub Pages for deployment

---

## Repository structure

```
.
├── .github/workflows/deploy-panels.yml   # builds all three apps and publishes to GitHub Pages
├── apps/
│   ├── customer/                         # customer web app (mobile-first)
│   │   ├── public/
│   │   │   ├── icons/                    # logo + favicon
│   │   │   └── images/                   # pharmacy, owner and sample prescription photos
│   │   └── src/
│   │       ├── components/               # Header, BottomNav, ProfileMenu, Modal, Pills, Icon,
│   │       │                             # StarRating, DemoQr, PickupTracker, UndoBanner, Skeleton
│   │       ├── context/                  # AppContext (language, profile, requests, reviews, undo,
│   │       │                             # sound, navigation, skeleton readiness)
│   │       ├── data/                     # pharmacies, medicines, samples, requests, orders,
│   │       │                             # reviews, hours, faq
│   │       ├── hooks/                    # keyboard viewport safety
│   │       ├── i18n/                     # hi-Latn (Hinglish), hi-IN, en-US + translate helper
│   │       ├── assets/fonts/             # bundled Noto Sans Devanagari woff2
│   │       ├── pages/                    # Splash, Home, MedicineRequest, Prescription,
│   │       │                             # Confirmation, Payment, MyRequests, NearbyShops,
│   │       │                             # Help, Reviews
│   │       ├── utils/                    # asset() helper, optional success chime
│   │       └── styles/                   # tokens.css, global.css
│   ├── shop/                             # pharmacy owner panel
│   │   ├── public/icons/
│   │   └── src/                          # App.tsx, main.tsx, styles.css
│   └── admin/                            # network admin panel
│       ├── public/icons/
│       └── src/                          # App.tsx, main.tsx, styles.css
├── .gitignore
└── README.md
```

Each app has its own `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json` and `index.html`. There is no root workspace; run commands inside each app directory.

---

## Install and run locally

Requirements: **Node.js 20 or newer** (the CI workflow uses Node 22) and npm.

```bash
# Customer app — http://localhost:5173
cd apps/customer
npm install
npm run dev

# Shop panel — http://localhost:5174
cd apps/shop
npm install
npm run dev

# Admin panel — http://localhost:5175
cd apps/admin
npm install
npm run dev
```

The dev servers bind to all interfaces and accept sandbox/preview hosts, so they also work behind a forwarded preview URL. Ports are set in each app's `vite.config.ts`.

### Build and preview

```bash
cd apps/customer        # or apps/shop, apps/admin
npm run build           # type-checks with tsc, then builds to dist/
npm run preview         # serves the production build locally
npm run typecheck       # type-check only
```

To check a production build under a Pages-style sub-path:

```bash
npm run build -- --base="/my-repo/customer/"
npm run preview -- --base="/my-repo/customer/"
```

When `GITHUB_REPOSITORY` is available (as it is in Actions), each Vite config derives its base as `/<repo>/<app>/` automatically. For local builds the base is `/` unless `VITE_BASE_PATH` or `--base` is supplied.

---

## Deployment to GitHub Pages

The workflow at `.github/workflows/deploy-panels.yml` is already configured to:

1. Run on every push to `main` (and manually via **Run workflow**).
2. Install each app with `npm ci` from its committed lockfile on Node 22.
3. Build each app with the correct base path:
   - customer → `/$(repo)/customer/`
   - shop → `/$(repo)/shop/`
   - admin → `/$(repo)/admin/`
4. Combine the three `dist/` folders into `_site/customer`, `_site/shop` and `_site/admin`.
5. Upload the artifact with `actions/upload-pages-artifact@v3` and deploy it with `actions/deploy-pages@v4`.

**One-time GitHub setting:** open the repository on GitHub, go to **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**. No branch or `/docs` folder needs to be selected.

After that, every push to `main` publishes:

- `https://<owner>.github.io/<repo>/customer/`
- `https://<owner>.github.io/<repo>/shop/`
- `https://<owner>.github.io/<repo>/admin/`

Check the **Actions** tab for the result of the latest *Build and Deploy All Panels* run. If the Pages source has not been switched to GitHub Actions, the build job still passes but the deploy job will fail — switch the setting and re-run the workflow.

There is intentionally **no in-app panel switcher**: the three apps are separate destinations.

---

## Demo data and limitations

- **No backend of any kind.** Medicine requests, prescription requests, status changes, profile edits and preferences live only in the browser (React state and, for a few fields, `localStorage`). Clearing site data or using another browser starts fresh.
- **Preset responses only.** In the customer app, "Available / Not available / Expected tomorrow" are sample buttons that change local state and stand in for the shop's reply; they are not sent to the shop panel or anywhere else. Likewise, responses in the shop panel do not update the customer app. "Shop marked it ready" and "Collected at shop" are demo buttons the customer presses to preview the later stages — no real shop acts on them.
- **Demo prices and bills are invented.** The item list, unit prices (₹), totals and per-unit labels shown after a demo shop reply are fictional sample data, not a quotation. A prescription request's items are supplied by the demo shop as a fixed sample list because the app does not read prescriptions or choose substitutes. Every bill is marked **"Demo preview — not a tax invoice"**.
- **There is no real payment, QR, invoice or reservation.** The demo payment screen, the sample QR on it and the pickup QR are decorative patterns only (not scannable). The "Complete demo payment" button only changes local demo state. There is no cash-on-delivery option in this flow — online payment is the only demo option offered.
- **Reviews are fictional and local.** Seeded reviews are invented. Reviews submitted in the demo are stored only in this browser on this device, are shown as "You (demo)", and are never sent to a pharmacy or posted publicly.
- **Pickup is at the shop only.** "Ready for pickup" appears only after the demo shop-ready button is pressed; the pickup code and QR are fictional and there is no home delivery.
- **Fictional content.** Shops, owners, owner photos, phone numbers, addresses, opening hours, distances, request numbers, reviews and admin charts are invented for demonstration. Owner profiles show only the fictional name and role. Map links open a generic search for the fictional address and call links use the fictional numbers.
- **The QR code in the shop panel is not a real QR code.** It is a decorative pattern; the actual demo entry point is the `?pharmacy=<slug>` query parameter.
- **No location access.** Nearby shops are a fixed fictional list with fixed distances; the app never asks for the device location.
- **The Help bot is not AI.** It is a fixed rule-based matcher over preset FAQ answers and is labelled "Preloaded demo answers · Not AI" ("Pehle se set demo jawab · AI nahi").
- **Camera and gallery photos never leave the device.** In the browser they are previewed with a temporary in-memory object URL that is revoked when replaced or removed. The saved request stores only the placeholder text `local-demo`, never the photo bytes or URL, so real prescription photos are never written to `localStorage`. Sample options store only the bundled sample filename.
- **Undo and deletion are local and demo-only.** Deleting a request, a prescription preview, profile data or the demo account only changes browser state/localStorage and shows a 60-second Undo banner; the Undo disappears if the page is reloaded. Nothing is deleted on any server, and shop records or other customers' data can't be reached from the customer app.
- **Success sound is optional and best-effort.** A short Web Audio chime (no audio file) is synthesized only after a user action and only when the browser allows audio; it is purely decorative and can be switched off.
- **Fonts.** Plus Jakarta Sans and Inter are requested from Google Fonts at runtime; Noto Sans Devanagari is bundled locally. Offline, the apps fall back to system fonts.
- **Not production-ready.** There is no authentication, authorisation, validation on a server, rate limiting, audit trail, encryption or compliance handling. Do not present this demo as a live pharmacy service.

### Privacy warning — do not use real prescriptions

The prescription screen exists only to demonstrate a flow. **Never upload or photograph a real prescription, medicine strip, or any document containing a patient's name, doctor's details, address or other personal health information.** The sample images bundled with the app are stock photos of generic medication with no personal data. Camera and gallery photos are previewed locally in the browser only and are not uploaded, stored or transmitted — but the demo must not be used with real patient data.

---

## Quality checks performed

- `npm run typecheck` and `npm run build` (which runs `tsc --noEmit` first) succeed for the customer app, including a build with the workflow's `--base="/DAVA-SAATHI/customer/"` override. The shop and admin apps were not modified in this round.
- Headless Chromium (Playwright, 390×844 and 320×568, mobile/touch emulation) was used against the production preview to verify the customer app:
  - **Skeletons:** a skeleton appears on first load and on refresh (Home, Requests, Confirmation, Payment, and after switching language), is marked `aria-busy`, shows no spinner, matches the screen (including a 5-slot mock nav on nav screens and a raised centre circle), and leaves zero `.sk` elements once the screen is ready. Refreshing on Confirmation/Payment restores the same request and screen from session storage without re-showing the "new request" hero.
  - **Home:** QR pharmacy prominence, photo/name/status/address/hours, both primary actions, owner row → owner profile modal (large 800×1200 photo, name, role, demo note, close), reviews card (average 4.4, "5 demo reviews", two latest reviews, "See all reviews" → full list of 5), nearby mini photos loading after scroll.
  - **Bottom nav:** five items with the centre "Parcha scan" button (document/scan icon, not plus) opening the Prescription Camera/Gallery screen; nav hidden on form screens and when a field is focused (`input-focused` class toggles); no overflow at 320px.
  - **Medicine flow:** empty-list validation; adding two catalogue suggestions plus a manually typed item with a unit select; quantity steppers on individual items; unit change updating the label ("bottles" → "packs"); removing an item; review step shows name/strength/quantity/unit with no prices; saving creates the demo request.
  - **Prescription flow:** local file preview shown from a temporary `blob:` URL (revoked/never stored), sample previews, review and save; after saving, `localStorage` contained only the placeholder `local-demo` (no `blob:`, `data:image` or base64 content); removing the preview shows the 60-second Undo banner and Undo restores it.
  - **Demo flow:** pending → Available adds the itemised demo bill with demo prices/totals, the "Demo preview — not a tax invoice" disclaimer, the online-payment-only note and the pay button; Not available / Expected tomorrow show no bill and mark the tracker stopped; tracker step classes checked at every stage (pending, Available, Preparing, Ready for pickup, Collected); Ready for pickup never appears at Available; the reply options lock after payment; payment screen shows "Demo payment — no money charged", the demo amount, the decorative QR (labelled non-scannable) and completion shows the success animation/text + Preparing; the demo ready button then shows the pickup code, decorative QR and "Pickup at shop · No home delivery"; the demo collected button unlocks the review form.
  - **Reviews:** locked until Collected; 0-star submit shows the validation message; 4- and 5-star selection lights the right stars; submitting shows the saved review and toast; the new reviews appear on Home (count 5 → 6, average updated) and in the full list with the "You (demo)" chip.
  - **Delete & Undo:** deleting from the confirmation screen and from My Requests removes the card immediately, shows the Undo banner with a visible countdown ticking 60s → 59s and a shrinking progress bar, Undo restores the request at its original position, and the banner disappears. Removing a prescription preview and deleting profile data were also undone successfully.
  - **Account delete:** the confirmation dialog text, cancel ("No, keep it") and confirm were exercised; confirming cleared the profile and all requests, showed the Undo banner, and Undo restored the requests and saved profile.
  - **Menu:** grouped headings, visible "Swipe up for more" cue when scrollable, tapping the cue scrolls by ~190px, cue disappears at the bottom, Sign out is reachable and not covered by the cue; sound switch present alongside reminders; drawer scroll padding checked.
  - **Language:** default `lang="hi-Latn"`; हिंदी (`hi-IN`) and English (US) (`en-US`) switch instantly, Hindi persists after a refresh, Devanagari renders after fonts load, and no raw translation keys or `undefined` appeared on Home/Requests.
  - **Toast/Undo overlap:** with an Undo banner visible on a nav screen, the toast sits above the banner (computed bounding boxes checked).
  - **Layout:** `scrollWidth === clientWidth` at 390 and 320 on Home, Requests, Medicine form/review, Confirmation, Payment and Reviews; star buttons, nav items, owner row, View-all button and delete buttons measured at ≥44px; zero console/page errors across all runs.
- Not testable in the sandbox: real on-device keyboard height (checked by toggling the root classes and focusing fields), actual audio output (the chime is best-effort and guarded; no errors were raised), and real camera capture or scanning of the decorative QR codes.

Deployment itself is only confirmed by the GitHub Actions run — check the Actions tab after pushing.
