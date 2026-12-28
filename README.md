<img src="./docs/banner.svg" alt="MARS Clothing Brand Banner" width="100%" />

# MARS — Red Horizon Luxury Atelier Storefront

An avant-garde luxury fashion editorial storefront built with **HTML5, CSS3, Vanilla JavaScript, Three.js WebGL, and GSAP 3 + ScrollTrigger**. Designed around a **"Red Horizon / Luxury Atelier"** aesthetic — obsidian matte (`#080707`), volcanic charcoal (`#121010`), ivory bone (`#f4efe8`), Martian rust-vermilion (`#c84b31`), and brushed bronze (`#b89166`) — showcasing 16 curated Men's and Women's ready-to-wear silhouettes.

> **Transparency Note:** This repository is a **static front-end storefront showcase**. Shopping bag state persists locally via `localStorage`, and all search, filtering, sorting, and form validation run client-side in the browser. Account pages (`signin.html`, `createNEW.html`), contact submission (`contact.html`), and checkout simulation (`cart.html`) are front-end UI demonstrations with **no backend authentication, database, or payment gateway**.

---

## Key Features

### Interactive Visuals & Editorial Motion
- **Three.js WebGL Hero (`mars-scene.js`)** — Dynamically imports Three.js (`v0.170.0` via jsDelivr ESM CDN) to render an interactive Martian atmospheric dust & red-silk procedural particle wave with dual orbital horizon rings. Reacts organically to pointer movement and scroll progress, respects `prefers-reduced-motion`, pauses when off-screen or hidden, and degrades cleanly to a CSS radial horizon backdrop if offline or WebGL is unavailable.
- **GSAP 3 + ScrollTrigger Choreography (`mars-motion.js`)** — Masked editorial headline entrances, scroll-scrubbed parallax on campaign lookbook photography, staggered archive grid reveals, smooth filter/sort grid transitions, and infinite marquee announcements.
- **Custom Toast Feedback** — Architectural bottom-right toast notifications displaying the added garment's thumbnail, size, title, and live bag shortcut (replacing intrusive `window.alert` dialogs).

### Working Client-Side Storefront
- **Unified 16-Piece Garment Catalog (`catalog.js`)** — Structured catalog preserving all 8 Men's (`img/Products/p1`–`p8`) and 8 Women's (`img/women-pro/wp1`–`wp8`) garment photography sets, including multi-angle studio galleries for pieces with alternate shots (`p1`–`p4`, `wp1`).
- **Live Catalog Search, Category Pills & Price Sorting** — Real-time keyword search (matching title, category, colorway, fit, composition, and SKU), dynamic category filter pills with item counts, and price/alphabetical sorting on both `men.html` and `women.html` with GSAP re-reveal transitions.
- **Dynamic Product Detail Pages (`sproduct.html`, `wsproduct.html`)** — Query-driven hydration (`?id=m-01`..`m-08`, `?id=w-01`..`w-08`) with multi-angle thumbnail switcher, size selector (`XS`–`XL`), quantity stepper, fabric specs, and companion product recommendations.
- **Persistent `localStorage` Shopping Bag (`script.js`, `cart.html`)** — Synchronized live bag count badge across every page and browser tab (`storage` event), per-item size tracking, `− / +` quantity controls, item removal, complimentary courier shipping progress bar (threshold `EGP 1,500`), demo promo code (`MARS10` for 10% off), and simulated demo checkout summary.
- **Client-Side Form Validation Demo (`checker.js`, `signin.html`, `createNEW.html`)** — Clearly labeled front-end showcase screens with inline email/password/confirmation validation and non-submitting confirmation feedback.

---

## Architecture & File Map

```text
MARS-CLOTHING-BRAND/
├── docs/
│   └── banner.svg          # Animated dark-mode-native SVG banner (pure CSS keyframes)
├── img/
│   ├── Products/p1..p8/    # Men's garment photography (including multi-angle galleries)
│   ├── women-pro/wp1..wp8/ # Women's garment photography (including multi-angle galleries)
│   ├── banner/             # Editorial campaign & lookbook imagery
│   ├── about/              # Archive assets
│   └── feature/            # Legacy icon assets
├── index.html              # Home page — Three.js WebGL hero, division split, featured archive & lookbook
├── men.html                # Men's Archive — live search, category pills, sort & 8-piece grid
├── women.html              # Women's Archive — live search, category pills, sort & 8-piece grid
├── sproduct.html           # Dynamic Men's garment detail page (?id=m-01..m-08)
├── wsproduct.html          # Dynamic Women's garment detail page (?id=w-01..w-08)
├── cart.html               # Persistent localStorage shopping bag, shipping meter & demo promo/checkout
├── about.html              # Atelier manifesto & four house pillars
├── contact.html            # Cairo showroom details, embedded map & client-side dispatch form
├── signin.html             # Client Sign In UI showcase (client-side validation only)
├── createNEW.html          # Account Registration UI showcase (client-side validation only)
├── style.css               # Unified Red Horizon / Luxury Atelier design system
├── acc.css                 # Form validation state styling
├── catalog.js              # Single source of truth for all 16 real products & EGP formatting
├── mars-scene.js           # Three.js ESM WebGL Martian dust & red-silk particle wave hero
├── mars-motion.js          # GSAP 3 + ScrollTrigger editorial motion choreography
├── script.js               # CartManager, live catalog filtering/sorting, PDP hydration & toasts
└── checker.js              # Client-side validation for demo account forms
```

---

## Quick Start

Because `mars-scene.js` uses native ES Modules (`<script type="module">`), serve the directory over HTTP rather than opening `index.html` via `file://`:

```bash
git clone https://github.com/MohameedAlaa/MARS-CLOTHING-BRAND.git
cd MARS-CLOTHING-BRAND
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in any modern browser.

Alternative local servers:
```bash
# Node.js
npx serve -l 8000 .
```

---

## Tech Stack

| Layer | Implementation |
| --- | --- |
| **Markup & Styling** | Semantic HTML5, CSS Custom Properties, CSS Grid & Flexbox (`Cormorant Garamond`, `Syne`, `Space Grotesk`) |
| **3D WebGL Scene** | Three.js `0.170.0` (jsDelivr ESM CDN) — custom GLSL particle wave shader + orbital geometry |
| **Motion Choreography** | GSAP `3.12.7` + ScrollTrigger (jsDelivr CDN) with `prefers-reduced-motion` guard |
| **Client State & Filtering** | Vanilla ES6+ JavaScript + browser `localStorage` (`marsCart`) |
| **Icons & Branding** | Zero external icon fonts — crisp inline SVG emblems and UI strokes |

---

## License

MIT License — see the repository for details.
