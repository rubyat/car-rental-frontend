# Locations Hero — Design Spec

**Date:** 2026-04-20
**Scope:** `/locations` page hero section (Brisbane as the first city).
**Status:** Approved for implementation planning.

---

## 1. Intent

A high-impact, creative hero for the Locations page. Follows the structural composition of the Turo reference image (headline + subheading + search + location illustration side-by-side, with a breadcrumb trail) but is rebuilt in the car-rental project's existing monochrome dark brand — not a copy.

Feels premium, futuristic, location-focused. Serves as the visual signature for location landing pages and is built to extend to additional cities.

---

## 2. Brand System Constraints (strict)

Source: `app/globals.css`, `app/layout.tsx`, `app/components/home/Hero.tsx`, `app/components/home/BookingBar.tsx`.

- **Colors:** `--color-primary: #0F0F0F`, `--color-secondary: #000000`, `--color-tertiary: #F5F5F5`, `--color-white: #FFFFFF`. Monochrome only. No accent hues introduced.
- **Typography:** Figtree (body, `--font-figtree`) + Inter (`--font-sans`). Bold, tracking-tight headings following the homepage Hero scale.
- **Radii:** `rounded-2xl` on cards, `rounded-full` on CTAs/chips/pins, `rounded-xl` on input fields.
- **Shadow:** homepage BookingBar pattern, adapted for dark — `shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]` with `ring-1 ring-white/12`.
- **Motion primitives:** reuse `fadeUp`, `fadeUpIn`, `heroBloom`, `heroBreathe`, `speedStreak`, `groundHaze`, `staggerContainer`, `pressable`, `IN_VIEW_ONCE`, `INSTANT` from `app/lib/motion.ts`. One small addition: a `strokeDraw` variant (pathLength 0→1) added to the same file.
- **Reduced motion:** every entrance animation collapses to `INSTANT`; all ambient loops (pulses, streaks, bloom-breathe, stroke-draw) stop. Gated on `useReducedMotion()`.

---

## 3. Layout & Grid

- **Section wrapper:** `relative isolate bg-secondary text-white overflow-hidden min-h-[85vh] lg:min-h-[78vh]`. Not full-screen; content follows directly beneath on location pages.
- **Container:** `mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20`.
- **Grid:** `grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`. Left `lg:col-span-7`, right `lg:col-span-5`.
- **Mobile:** single column, skyline moves above the text block at a clamped height (~240 px); breadcrumb stays at the very top; search card stays directly under the subheading.

```
┌────────────────────────────────────────────────────────────┐
│ [ topo-grid · light bloom · speed streaks · bg-secondary ] │
│                                                            │
│  Car rental → Australia → Brisbane, QLD   ← breadcrumb     │
│                                                            │
│  ┌───────────────────────────┐  ┌─────────────────────────┐│
│  │ LOCATION · AUSTRALIA      │  │                         ││
│  │                           │  │   [ Brisbane skyline    ││
│  │ Car hire in               │  │     wire-frame SVG      ││
│  │ Brisbane, QLD             │  │     + 3 glowing pins    ││
│  │                           │  │     + topo mesh ]       ││
│  │ Subheading copy.          │  │                         ││
│  │                           │  │                         ││
│  │ ┌─ glass search card ──┐  │  │                         ││
│  │ │ Pick-up · Drop-off · │  │  │                         ││
│  │ │ Vehicle · [→]        │  │  │                         ││
│  │ └──────────────────────┘  │  │                         ││
│  │ Popular: [Airport][South  │  │                         ││
│  │           Bank][Gold C.]  │  │                         ││
│  │                           │  │                         ││
│  │ 320+ · 12 pts · 24/7      │  │                         ││
│  └───────────────────────────┘  └─────────────────────────┘│
│          col-span-7 (60%)            col-span-5 (40%)      │
└────────────────────────────────────────────────────────────┘
```

---

## 4. Content & Typography

### 4.1 Breadcrumb (top of left column)
- Wrapper: `<nav aria-label="Breadcrumb">` with `<ol>`.
- Classes: `text-[12px] sm:text-[13px] font-medium tracking-wide text-white/50 flex items-center gap-2`.
- Separator: `→` arrow in `text-white/30`.
- Final crumb: `text-white/80` with `aria-current="page"`.
- Content for Brisbane: `Car rental → Australia → Brisbane, QLD`.

### 4.2 Eyebrow tag (above H1)
- Classes: `inline-flex items-center gap-2 px-3 py-1 rounded-full ring-1 ring-white/15 bg-white/5 backdrop-blur-sm`.
- Label: `text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-white/70`.
- Dot: `h-1.5 w-1.5 rounded-full bg-white animate-pulse`.
- Content: `LOCATION · AUSTRALIA`.

### 4.3 H1
- Classes: `font-bold tracking-tight text-white text-[32px] sm:text-[44px] lg:text-[60px] leading-[1.05] max-w-xl lg:max-w-2xl mt-5`.
- Two spans, each with `fadeUp`, staggered:
  - Line 1: `Car hire in`
  - Line 2: `Brisbane, QLD` — rendered with `bg-clip-text` gradient `bg-gradient-to-r from-white to-white/70` for premium polish (still monochrome).

### 4.4 Subheading
- Classes: `mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.6] text-white/65 max-w-md lg:max-w-lg`.
- Copy: *Discover our curated fleet across Brisbane — airport pickups, city-center drop-offs, and weekend escapes down the Gold Coast.*

### 4.5 Trust strip (below search card, above nothing / end of column)
- Classes: `mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] sm:text-[13px] text-white/55`.
- Three items, separated by `<span class="h-3 w-px bg-white/15" aria-hidden />`:
  1. Icon `Car` (size 13) + `320+ vehicles available`
  2. Icon `MapPin` (size 13) + `12 pickup points`
  3. Icon `Clock` (size 13) + `24/7 support`
- Icons: `text-white/45`, all from `lucide-react`.

---

## 5. Search Card

Adapted from the homepage `BookingBar` but restyled for the dark hero (glass card, not white card) and trimmed to 3 fields (the city is implied — no "Where" field).

### 5.1 Card wrapper
- Classes: `w-full max-w-xl bg-white/8 backdrop-blur-xl rounded-2xl ring-1 ring-white/12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]`.
- Inner: `flex flex-col sm:flex-row sm:items-stretch sm:divide-x divide-white/10 p-2`.

### 5.2 Fields (3)
1. **Pick-up date** — `DatePicker` with `variant="inline"`, label `Pick-up`, icon `CalendarDays`.
2. **Drop-off date** — `DatePicker` with `variant="inline"`, label `Drop-off`, icon `CalendarDays`.
3. **Vehicle type** — minimal inline dropdown, label `Vehicle`, placeholder `Any type`, icon `Car`. Implemented as a styled native `<select>` (no new UI primitive).

Each field:
- Container: `flex-1 min-w-0 px-4 py-2.5 rounded-xl transition-colors focus-within:bg-white/6`.
- Label: `block text-[11px] text-white/50 mb-1 tracking-wide uppercase`.
- Icon: `size={14}` in `text-white/45`.
- Value/input: `text-[14px] text-white placeholder:text-white/35 bg-transparent outline-none`.

### 5.3 Search CTA
- Desktop: icon-only circle at card right edge — `h-11 w-11 rounded-full bg-white text-black hover:bg-white/90 flex items-center justify-center` with `ArrowRight size={16}`.
- Mobile: full-width pill below the fields — `w-full rounded-full bg-white text-black font-medium text-[14px] py-3` with label `Find a car` and icon.
- Uses `pressable` motion for hover/tap.

### 5.4 Quick-pick chips (below card)
- Wrapper: `mt-3 text-[12px] text-white/45 flex flex-wrap items-center gap-2`.
- Prefix label: `Popular:`.
- Each chip: `rounded-full ring-1 ring-white/15 px-2.5 py-1 text-white/70 hover:text-white hover:ring-white/30 transition`.
- Chips for Brisbane: `Brisbane Airport`, `South Bank`, `Gold Coast`.

---

## 6. Right Column — Skyline Illustration

Inline SVG (not raster) so strokes, glow, and animation stay crisp and themeable.

### 6.1 Container
- Classes: `relative w-full aspect-[5/4] lg:aspect-[4/3]`.
- Stacking (bottom → top), all `pointer-events-none` except pins:
  1. **Topo-mesh backdrop** — 6 concentric rings SVG, `stroke-white/[0.06]`, `stroke-width="1"`, offset lower-right, masked via `mask-image: radial-gradient(...)` so it fades at edges. Static.
  2. **Horizon line** — single hairline `stroke-white/15` across the bottom third.
  3. **Skyline SVG** — detailed below.
  4. **Glowing pins** — 3 markers; pointer-events-auto to allow hover.
  5. **Light bloom** — one soft radial `rgba(255,255,255,0.18)` → transparent, `filter: blur(24px)`, positioned behind the tallest tower.

### 6.2 Skyline SVG (Brisbane)
- `viewBox="0 0 600 400"`, `w-full h-full`.
- Paths: `stroke="currentColor"` with parent `text-white`, `stroke-width="1.25"`, `fill="none"`, `stroke-linejoin="round"`, `stroke-linecap="round"`.
- Depth via opacity tiers:
  - Back layer: `opacity-30`
  - Mid-ground: `opacity-55`
  - Foreground landmarks (clock tower + Story Bridge arches): `opacity-90`
- Content: ~9–12 building silhouettes + 1 bridge arch + a handful of window-dot accents (`fill-white/40`, `r="1"`).
- Entrance: `strokeDraw` variant (pathLength 0→1), `duration: 1.4s`, staggered per path by 0.08s. Starts after the text stagger completes (~t=0.95s).

### 6.3 Glowing pins (3)
- Positions:
  - Pin 1 `top-[32%] left-[28%]` — `CBD` (active by default)
  - Pin 2 `top-[48%] left-[58%]` — `South Bank`
  - Pin 3 `top-[38%] left-[78%]` — `Airport`
- Structure per pin:
  - Outer ring: `h-8 w-8 rounded-full bg-white/10 ring-1 ring-white/30`.
  - Pulsing halo: motion element, scale `1 → 1.8`, opacity `0.6 → 0`, duration 1.8s, loop.
  - Inner dot: `h-2 w-2 rounded-full bg-white`.
  - Label chip (appears on hover, visible by default on active pin): `absolute -top-2 left-full ml-2 whitespace-nowrap rounded-full bg-white text-black px-2 py-0.5 text-[10px] font-medium`.
- Halo pulses staggered: delays `0s`, `0.9s`, `1.7s`.
- Active pin (CBD) keeps chip visible by default.
- Accessibility: each pin has `aria-label="Pickup location: {name}"`.

### 6.4 Connecting trace (route hint)
- Dashed `stroke-white/20 stroke-dasharray="2 4"`, curved path loosely connecting the 3 pins.
- Animates dash-offset on mount, ~2s duration, starts at ~t=2.4s.

### 6.5 Mobile adjustments
- Container height clamped to ~240 px.
- Only 2 pins rendered (CBD + Airport).
- Topo-mesh hidden.
- Stroke-draw reduced to fade-in to keep first paint fast on mobile.

---

## 7. Background Atmosphere

Layered behind grid content, all `pointer-events-none absolute -z-10`:

1. **Base** — `bg-secondary` (`#000000`).
2. **Topo grid overlay** — full-section 40px × 40px SVG grid, `stroke-white/[0.04]`, masked with a radial gradient fade toward edges, strongest in the center-right.
3. **Light bloom** — `heroBloom` variant, positioned `right-[20%] top-[45%]`, footprint `w-[40vw] max-w-160` (smaller than homepage hero so the skyline dominates).
4. **Speed streaks** — 3 streaks (not 5), left half only, `speedStreak` variant; opacities 0.12–0.22; durations 2.8s / 3.4s / 2.2s with staggered delays.
5. **Left-edge vignette** — `w-[8vw]` gradient `rgba(0,0,0,0.5) → transparent` at left edge.
6. **Bottom fade** — `absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-secondary to-transparent` for a smooth handoff into the next section.

---

## 8. Motion Choreography

### 8.1 Entrance timeline (from section mount)
Using `staggerContainer({ staggerChildren: 0.12, delayChildren: 0.1 })`:

| t       | Element                              | Variant      |
|---------|--------------------------------------|--------------|
| 0.10s   | Breadcrumb                           | `fadeUp`     |
| 0.22s   | Eyebrow tag                          | `fadeUp`     |
| 0.34s   | H1 line 1 (`Car hire in`)            | `fadeUp`     |
| 0.46s   | H1 line 2 (`Brisbane, QLD`)          | `fadeUp`     |
| 0.58s   | Subheading                           | `fadeUp`     |
| 0.70s   | Search card                          | `fadeUpIn`   |
| 0.82s   | Quick-pick chips + Trust strip       | `fadeUp`     |
| 0.95s   | Skyline stroke-draw begins           | `strokeDraw` (path stagger 0.08s) |
| ~2.0s   | Pins fade in, halos start pulsing    | `fadeIn` + loop |
| ~2.4s   | Route trace dash-offset draw         | custom dash-offset |

### 8.2 Ambient loops
- Speed streaks slide indefinitely.
- Pin halos pulse on staggered loops.
- Light bloom breathes (`heroBreathe`, opacity 0.85 ↔ 1.0, ~6s).

### 8.3 Hover micro-interactions
- Pins: outer ring scale `1 → 1.1`; chip reveal via `fadeUp` (150 ms ease-out).
- Search fields: focus shifts `bg-white/6`.
- Quick-pick chips: `ring-white/15 → ring-white/30`, `text-white/70 → text-white` (200 ms).
- Search CTA: `pressable` variant (scale tap feedback).

### 8.4 Reduced motion
All entrance variants → `INSTANT`. Stroke-draw → plain fade-in. Halos, streaks, bloom-breathe, and trace draw all stop; pins rest in their default state with the active chip visible.

---

## 9. Component Architecture

```
app/components/locations/
├── hero.tsx                    ← container: layout, bg layers, grid, motion orchestration
├── hero-breadcrumb.tsx         ← breadcrumb trail (reusable across location pages)
├── hero-search.tsx             ← 3-field glass search card + quick-picks
├── hero-trust-strip.tsx        ← 3 micro-stats with dividers
├── skyline-illustration.tsx    ← right-column visual: topo-mesh + skyline + pins + trace
└── skyline/
    ├── brisbane-skyline.tsx    ← Brisbane-specific SVG paths (exports <g> of <path>s)
    ├── location-pin.tsx        ← single animated pin with label chip
    └── topo-mesh.tsx           ← concentric-ring backdrop SVG
```

### 9.1 `<Hero />` props
```ts
type LocationHeroProps = {
  breadcrumb: { label: string; href?: string }[];
  eyebrow: string;
  headline: { line1: string; line2: string };
  subheading: string;
  stats: { label: string; icon: "car" | "pin" | "clock" }[];
  quickPicks: string[];
  skyline: "brisbane";               // extend later: | "sydney" | "melbourne"
  pins: { x: string; y: string; label: string; active?: boolean }[];
};
```

### 9.2 Subcomponent boundaries
- `brisbane-skyline.tsx` exports an inner `<g>` of paths — not a full `<svg>`. The parent `<SkylineIllustration />` owns the viewBox and animation orchestration so adding new cities later only requires adding a sibling file with the same interface.
- `location-pin.tsx` is fully self-contained; owns its halo-pulse loop and hover-chip animation; takes `{ x, y, label, active?, pulseDelay? }`.
- `topo-mesh.tsx` is pure SVG decoration; optional `className` prop; no internal state.

### 9.3 Data flow
- `app/locations/page.tsx` imports `<Hero />` and passes Brisbane content as props.
- For this first pass the Brisbane content is defined inline in `page.tsx`; `app/lib/data/locations/` is reserved for future per-city data files.

### 9.4 Accessibility
- Skyline SVG is `aria-hidden` (decorative).
- Breadcrumb uses `<nav aria-label="Breadcrumb">`, `<ol>`, `aria-current="page"` on the last crumb.
- Pins have descriptive `aria-label` values.
- Focus rings preserved on all interactive elements (breadcrumb links, search fields, CTA, quick-picks, pins).
- Tab order follows visual order: breadcrumb → eyebrow (non-interactive) → search fields → CTA → quick-picks → pins.

### 9.5 Motion library addition
One new variant in `app/lib/motion.ts`:
```ts
export const strokeDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.4, delay: i * 0.08, ease: "easeInOut" }, opacity: { duration: 0.2 } },
  }),
};
```

---

## 10. Out of Scope (YAGNI)

- Dynamic `/locations/[city]` routing — separate task. This spec covers only the Brisbane hero at `/locations`.
- CMS integration, i18n, or localization.
- New Tailwind tokens or global CSS additions beyond the single `strokeDraw` motion variant.
- Formal test suite — verification is manual (375px / 768px / 1024px / 1440px; reduced-motion on; keyboard tab order; dark-mode contrast spot check).
- Additional city skylines (Sydney, Melbourne) — architecture supports them but they're not built here.

---

## 11. Verification checklist (pre-completion)

- [ ] Renders correctly at 375px, 768px, 1024px, 1440px.
- [ ] `prefers-reduced-motion: reduce` disables all ambient loops and collapses entrance to instant.
- [ ] Tab order: breadcrumb → search fields → CTA → quick-picks → pins.
- [ ] Focus rings visible on all interactive elements.
- [ ] All text meets WCAG AA contrast (≥4.5:1 for body, ≥3:1 for large). Spot-check `text-white/55` and `text-white/45` against `bg-secondary` — if either fails, raise opacity until it passes.
- [ ] No horizontal scroll at 375px.
- [ ] Search card and CTA maintain ≥44×44 px touch targets on mobile.
- [ ] No off-brand colors introduced anywhere.
- [ ] No new fonts introduced.
