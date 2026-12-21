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
| **Pharmacy Home** (opened from a QR) | The QR pharmacy is the most prominent element: photo, name, address, opening hours, demo Open/Closed status, a "closes in" hint only when valid hours exist, optional owner name/photo, and the two primary actions — **Find a medicine** and **Send prescription** — placed directly under the chemist's name so they are visible without scrolling. **Find a medicine** is the single strongest-colour button; **Map** and **Call** sit below as quieter secondary actions. A separate nearby-open section and clearly marked demo data follow. Gentle floating medicine accents appear over the shop photo (animation stops with `prefers-reduced-motion`). |
| **Medicine request** | A 3-step strip (Choose → Check details → Save request) keeps the flow clear. Suggestions show the medicine **name and strength** as text only, with no product photos; a manual name can also be typed. Quantity stepper, optional note and a review step come next. |
| **Prescription request** | Visible **Camera** and **Gallery** buttons open the phone camera or photo picker and show a preview; three harmless demo sample photos are offered as an alternative. Every photo is labelled **"Local demo preview — not uploaded"**, with a note that it stays on the phone and is never uploaded or sent. Photos can be replaced or removed, then the request is reviewed. |
| **Confirmation / status** | Clearly titled **Demo request saved**, stating nothing was sent and the request exists only on this device. Shows a demo request number, a copyable summary, and preset sample responses (Available, Not available, Expected tomorrow) labelled as demo. Responses can be tried for new and reopened requests. |
| **My Requests** | Fictional request history with All / Medicine / Prescription filters and a way to reopen any demo request. |
| **Nearby Shops** | Fictional shop cards with distance, demo open state, hours and Map/Call links. The QR pharmacy is never replaced by the nearby list, and no live location is requested. |
| **Help** | Quick-tap FAQ chips (hours, medicine requests, status, contacting the shop), a **preloaded preset-answer demo bot** explicitly labelled *AI nahi / Not AI*, and manual text entry. |

**Navigation**

- A bottom navigation bar with exactly four destinations: **Home**, **My Requests**, **Nearby Shops**, **Help**, each with a clear active state.
- The main actions live on Home, not buried in a profile menu.
- A top-right avatar opens a side drawer with: **Profile** (optional name and phone), **Language**, **Notification preference**, **Help & privacy**, and **Demo reset / Sign out**.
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

The top-right avatar opens a side drawer arranged in three named groups: **Your profile** (guest card, optional name/phone), **Preferences** (language, demo reminders) and **More** (help & privacy, reset demo, sign out). When the drawer can scroll further, a visible **"Scroll for more"** pill, a bottom fade and a thin scrollbar appear; they disappear once the bottom is reached.

**Look and feel**

- Warm cream background (`#f8f4ea`), pharmacy green and mint accents, rounded glass-effect cards, soft layered shadows and restrained blur.
- Headings use **Plus Jakarta Sans**, Latin body text uses **Inter**, Hindi uses **Noto Sans Devanagari**, each with system fallbacks.
- Every interactive control is at least 44px tall on mobile; primary buttons are full-width and stacked above secondary actions.
- Realistic pharmacy photography is used for shops, owners and sample prescriptions — no cartoon illustrations.
- Motion is subtle and respects `prefers-reduced-motion`.
- **Keyboard and form usability:** focused fields scroll into view, the page can scroll while the keyboard is open, the bottom navigation is hidden and the toast moved while typing, inputs use appropriate mobile `type`, `inputMode` and `autoComplete`, and labels/validation messages stay visible without clipping.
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
│   │       ├── components/               # Header, BottomNav, ProfileMenu, Modal, Pills, Icon
│   │       ├── context/                  # AppContext (language, profile, requests, navigation)
│   │       ├── data/                     # pharmacies, medicines, samples, requests, hours, faq
│   │       ├── hooks/                    # keyboard viewport safety
│   │       ├── i18n/                     # hi-Latn (Hinglish), hi-IN, en-US + translate helper
│   │       ├── assets/fonts/             # bundled Noto Sans Devanagari woff2
│   │       ├── pages/                    # Splash, Home, MedicineRequest, Prescription,
│   │       │                             # Confirmation, MyRequests, NearbyShops, Help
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
- **Preset responses only.** In the customer app, "Available / Not available / Expected tomorrow" are sample buttons that change local state; they are not sent to the shop panel or anywhere else. Likewise, responses in the shop panel do not update the customer app.
- **Fictional content.** Shops, owners, photos of people, phone numbers, addresses, opening hours, distances, request numbers and admin charts are invented for demonstration. Map links open a generic search for the fictional address and call links use the fictional numbers.
- **The QR code in the shop panel is not a real QR code.** It is a decorative pattern; the actual demo entry point is the `?pharmacy=<slug>` query parameter.
- **No location access.** Nearby shops are a fixed fictional list with fixed distances; the app never asks for the device location.
- **The Help bot is not AI.** It is a fixed rule-based matcher over four preset FAQ answers and is labelled "Preloaded demo answers · Not AI" ("Pehle se set demo jawab · AI nahi").
- **Camera and gallery photos never leave the device.** In the browser they are previewed with an in-memory object URL that is revoked when replaced or removed, and the saved request stores only a placeholder text, not the photo bytes.
- **No sound is played.** No audio is bundled; any sound preference is not wired to playback.
- **Fonts load from Google Fonts** at runtime. Offline, the apps fall back to system fonts.
- **Not production-ready.** There is no authentication, authorisation, validation on a server, rate limiting, audit trail, encryption or compliance handling. Do not present this demo as a live pharmacy service.

### Privacy warning — do not use real prescriptions

The prescription screen exists only to demonstrate a flow. **Never upload or photograph a real prescription, medicine strip, or any document containing a patient's name, doctor's details, address or other personal health information.** The sample images bundled with the app are stock photos of generic medication with no personal data. Camera and gallery photos are previewed locally in the browser only and are not uploaded, stored or transmitted — but the demo must not be used with real patient data.

---

## Quality checks performed

- `npm ci` and `npm run build` (which runs `tsc --noEmit` first) succeed for all three apps locally and with the workflow's `--base="/<repo>/<app>/"` override.
- The generated customer `index.html` references assets and icons under the configured base path, so sub-path hosting works.
- Headless Chromium checks (390×844 and 320×568, plus 1280×900 for shop/admin) covered: splash → home → medicine request → review → saved request, prescription camera/gallery and sample preview → review → saved request, requests reopen + preset response, nearby, help FAQ chip reply, profile menu scroll cue, language switching (Hinglish / हिंदी / English US), `?pharmacy=greenleaf` deep link, shop panel tabs and admin section buttons. All reported zero horizontal overflow, zero console errors, and no interactive target under 44px on mobile. Keyboard-open behaviour was verified by toggling the root classes (`input-focused`, `keyboard-open`) and confirming the bottom nav hides and focused fields scroll into view; real on-device keyboard height could not be tested in the sandbox.

Deployment itself is only confirmed by the GitHub Actions run — check the Actions tab after pushing.
