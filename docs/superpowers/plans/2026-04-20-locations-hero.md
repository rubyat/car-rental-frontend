# Locations Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a cinematic-dark split-layout hero section for `/locations` (Brisbane) per the spec at `docs/superpowers/specs/2026-04-20-locations-hero-design.md`.

**Architecture:** One container component (`hero.tsx`) orchestrates grid, background atmosphere, and motion. Five focused sub-components handle breadcrumb, search card, trust strip, skyline illustration, and individual pins. All typography, colors, radii, and motion primitives come from the existing brand system — no new tokens. One small addition to `app/lib/motion.ts` (`strokeDraw` variant). The `DatePicker` inline variant gets a dark-themed sibling variant so it reads correctly on the dark hero.

**Tech Stack:** Next.js 15 (App Router) · React · TypeScript · Tailwind CSS v4 · `motion/react` (Framer Motion successor) · `lucide-react` icons · existing shadcn-based `DatePicker`/`Popover`/`Calendar`.

**Spec reference:** `docs/superpowers/specs/2026-04-20-locations-hero-design.md`

**Repo conventions:**
- No automated test suite exists; verification is manual (viewport + reduced-motion + keyboard).
- File naming: lowercase-kebab for components under `app/components/locations/`. The parent homepage uses PascalCase (`Hero.tsx`, `BookingBar.tsx`) but existing work-in-progress files in this project (`pickup-service/`, `explore-car.tsx`, `blog.tsx`, `testimonial.tsx`, `faq.tsx`) are lowercase-kebab, and the existing `app/components/locations/hero.tsx` is already lowercase. We'll match that convention throughout.
- Commits use Conventional Commits (`feat:`, `refactor:`, `docs:`). Footer `Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>`.

---

## File Structure

```
app/lib/motion.ts                                     ← MODIFY: add strokeDraw variant
app/components/ui/Date-picker.tsx                     ← MODIFY: add "dark-inline" variant
app/components/locations/
├── hero.tsx                                          ← REWRITE: was empty
├── hero-breadcrumb.tsx                               ← CREATE
├── hero-search.tsx                                   ← CREATE
├── hero-trust-strip.tsx                              ← CREATE
├── skyline-illustration.tsx                          ← CREATE
├── brisbane-content.ts                               ← CREATE (Brisbane-specific copy + pin data)
└── skyline/
    ├── brisbane-skyline.tsx                          ← CREATE
    ├── location-pin.tsx                              ← CREATE
    └── topo-mesh.tsx                                 ← CREATE
app/locations/page.tsx                                ← MODIFY: render <Hero /> with Brisbane content
```

**Each file's responsibility:**
- `hero.tsx` — section wrapper, grid layout, background atmosphere layers (topo-grid overlay, bloom, streaks, vignette, bottom fade), motion orchestration container. Composes all sub-components.
- `hero-breadcrumb.tsx` — accessible `<nav>` + `<ol>` breadcrumb trail.
- `hero-search.tsx` — glass card with 3 inputs (pick-up date, drop-off date, vehicle type) + quick-pick chips.
- `hero-trust-strip.tsx` — 3-stat row with dividers and icons.
- `skyline-illustration.tsx` — right-column container that composes `topo-mesh` + `brisbane-skyline` + pins + route trace.
- `brisbane-skyline.tsx` — exports a `<g>` of Brisbane SVG paths (no outer `<svg>`).
- `location-pin.tsx` — one self-contained animated pin with halo pulse and label chip.
- `topo-mesh.tsx` — decorative concentric-ring SVG backdrop.
- `brisbane-content.ts` — typed constant holding all Brisbane-specific props for `<Hero />`.
- `app/locations/page.tsx` — imports `<Hero />` and Brisbane content; remains thin.

---

## Task 1: Add `strokeDraw` motion variant

**Files:**
- Modify: `app/lib/motion.ts` (append at end, before final closing of file)

- [ ] **Step 1: Add the variant**

Open `app/lib/motion.ts` and append the following after the existing `speedStreak` function (after line 237):

```ts
export const strokeDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.4, delay: i * 0.08, ease: EASE_OUT_EXPO },
      opacity: { duration: 0.2, delay: i * 0.08 },
    },
  }),
};
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/lib/motion.ts
git commit -m "$(cat <<'EOF'
feat(motion): add strokeDraw variant for SVG path reveal

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 2: Extend `DatePicker` with a dark-inline variant

**Files:**
- Modify: `app/components/ui/Date-picker.tsx`

The current `inline` variant uses `text-foreground/60` and `text-foreground/40`, which read as dark-on-dark on the hero. Add a `dark-inline` variant that keeps the same structural classes but swaps foreground colors for white/xx.

- [ ] **Step 1: Update the variant type**

Find (line 15):
```ts
type DatePickerVariant = "outlined" | "inline";
```
Replace with:
```ts
type DatePickerVariant = "outlined" | "inline" | "dark-inline";
```

- [ ] **Step 2: Update the trigger class block**

Find (lines 52-61):
```ts
  const triggerClass =
    variant === "outlined"
      ? cn(
          "inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 justify-start font-normal w-full",
          className
        )
      : cn(
          "flex w-full items-center gap-2 bg-transparent outline-none text-[14px] text-foreground text-left cursor-pointer disabled:opacity-50",
          className
        );
```
Replace with:
```ts
  const triggerClass =
    variant === "outlined"
      ? cn(
          "inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 justify-start font-normal w-full",
          className
        )
      : variant === "dark-inline"
      ? cn(
          "flex w-full items-center gap-2 bg-transparent outline-none text-[14px] text-white text-left cursor-pointer disabled:opacity-50",
          className
        )
      : cn(
          "flex w-full items-center gap-2 bg-transparent outline-none text-[14px] text-foreground text-left cursor-pointer disabled:opacity-50",
          className
        );
```

- [ ] **Step 3: Update the wrapper div class**

Find (line 64):
```ts
    <div className={variant === "outlined" ? "flex flex-col gap-2" : "flex-1 min-w-0 px-4 py-3"}>
```
Replace with:
```ts
    <div
      className={
        variant === "outlined"
          ? "flex flex-col gap-2"
          : variant === "dark-inline"
          ? "flex-1 min-w-0 px-4 py-2.5 rounded-xl transition-colors focus-within:bg-white/6"
          : "flex-1 min-w-0 px-4 py-3"
      }
    >
```

- [ ] **Step 4: Update the label class**

Find (lines 67-74):
```ts
        <label
          htmlFor={triggerId}
          className={
            variant === "outlined"
              ? "text-sm font-medium leading-none"
              : "block text-[13px] text-foreground/60 mb-1.5"
          }
        >
```
Replace with:
```ts
        <label
          htmlFor={triggerId}
          className={
            variant === "outlined"
              ? "text-sm font-medium leading-none"
              : variant === "dark-inline"
              ? "block text-[11px] text-white/50 mb-1 tracking-wide uppercase"
              : "block text-[13px] text-foreground/60 mb-1.5"
          }
        >
```

- [ ] **Step 5: Update the CalendarIcon class**

Find (lines 85-93):
```ts
            <CalendarIcon
              size={16}
              strokeWidth={1.8}
              className={
                variant === "outlined"
                  ? "shrink-0 opacity-70"
                  : "text-foreground/60 shrink-0"
              }
            />
```
Replace with:
```ts
            <CalendarIcon
              size={variant === "dark-inline" ? 14 : 16}
              strokeWidth={1.8}
              className={
                variant === "outlined"
                  ? "shrink-0 opacity-70"
                  : variant === "dark-inline"
                  ? "text-white/45 shrink-0"
                  : "text-foreground/60 shrink-0"
              }
            />
```

- [ ] **Step 6: Update the empty-state span class**

Find (lines 94-96):
```ts
            <span className={date ? "" : variant === "outlined" ? "text-muted-foreground" : "text-foreground/40"}>
              {date ? format(date, "PPP") : placeholder}
            </span>
```
Replace with:
```ts
            <span
              className={
                date
                  ? ""
                  : variant === "outlined"
                  ? "text-muted-foreground"
                  : variant === "dark-inline"
                  ? "text-white/35"
                  : "text-foreground/40"
              }
            >
              {date ? format(date, "PPP") : placeholder}
            </span>
```

- [ ] **Step 7: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 8: Commit**

```bash
git add app/components/ui/Date-picker.tsx
git commit -m "$(cat <<'EOF'
feat(ui): add dark-inline variant to DatePicker

For embedding the picker inside dark/glass surfaces where the default
inline variant's foreground tokens would be invisible.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 3: Create `topo-mesh.tsx`

**Files:**
- Create: `app/components/locations/skyline/topo-mesh.tsx`

Pure decorative SVG — 6 concentric rings offset toward lower-right, masked to fade at edges.

- [ ] **Step 1: Create the file**

Create `app/components/locations/skyline/topo-mesh.tsx` with:

```tsx
import { cn } from "@/app/lib/cn";

type TopoMeshProps = {
  className?: string;
};

export default function TopoMesh({ className }: TopoMeshProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 400"
      className={cn(
        "absolute inset-0 w-full h-full pointer-events-none",
        className
      )}
      style={{
        maskImage:
          "radial-gradient(ellipse 70% 60% at 70% 65%, black 30%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 70% 65%, black 30%, transparent 80%)",
      }}
    >
      <g stroke="currentColor" strokeWidth="1" fill="none" className="text-white/[0.06]">
        <circle cx="420" cy="280" r="60" />
        <circle cx="420" cy="280" r="110" />
        <circle cx="420" cy="280" r="160" />
        <circle cx="420" cy="280" r="210" />
        <circle cx="420" cy="280" r="260" />
        <circle cx="420" cy="280" r="310" />
      </g>
    </svg>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/skyline/topo-mesh.tsx
git commit -m "$(cat <<'EOF'
feat(locations): add TopoMesh decorative SVG backdrop

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 4: Create `brisbane-skyline.tsx`

**Files:**
- Create: `app/components/locations/skyline/brisbane-skyline.tsx`

Exports a `<g>` of SVG paths — the parent `<SkylineIllustration />` owns the outer `<svg>`, viewBox, and animation orchestration. Three opacity tiers create depth. Uses `motion.path` so the parent's `variants` propagate to each path with the custom stagger index (`custom={i}`).

- [ ] **Step 1: Create the file**

Create `app/components/locations/skyline/brisbane-skyline.tsx` with:

```tsx
"use client";

import { motion } from "motion/react";
import { strokeDraw } from "@/app/lib/motion";

// Brisbane skyline — stylized wire-frame.
// Three depth tiers via opacity. viewBox owned by parent (0 0 600 400).
// Each path is a motion.path with custom={i} so parent stagger propagates.
//
// Baseline: y=340 (ground line).
// Back layer: opacity-30, low shorter buildings (y=260..300).
// Mid layer: opacity-55, taller towers (y=180..260).
// Foreground: opacity-90, Brisbane Clock Tower (center-left, tall) + Story Bridge arches (right).

const BACK_LAYER = [
  "M 20 340 L 20 300 L 50 300 L 50 340 Z",
  "M 50 340 L 50 280 L 85 280 L 85 340 Z",
  "M 85 340 L 85 290 L 120 290 L 120 340 Z",
  "M 220 340 L 220 295 L 260 295 L 260 340 Z",
  "M 400 340 L 400 290 L 450 290 L 450 340 Z",
  "M 520 340 L 520 300 L 580 300 L 580 340 Z",
];

const MID_LAYER = [
  "M 120 340 L 120 230 L 155 230 L 155 340 Z",
  "M 155 340 L 155 200 L 185 200 L 185 340 Z",
  "M 260 340 L 260 220 L 295 220 L 295 340 Z",
  "M 295 340 L 295 195 L 325 195 L 325 340 Z",
  "M 325 340 L 325 215 L 355 215 L 355 340 Z",
  "M 450 340 L 450 240 L 490 240 L 490 340 Z",
  "M 490 340 L 490 210 L 520 210 L 520 340 Z",
];

// Foreground: Brisbane City Hall-inspired clock tower (center-ish).
const FOREGROUND_TOWER = [
  "M 185 340 L 185 160 L 220 160 L 220 340 Z",
  "M 195 160 L 195 140 L 210 140 L 210 160 Z", // tower cap base
  "M 202 140 L 202 125", // tower spire
];

// Foreground: Story Bridge arches (right side).
const FOREGROUND_BRIDGE = [
  "M 360 340 Q 400 280 440 340", // main arch
  "M 400 340 L 400 295", // central pillar
  "M 385 340 L 385 310", // side pillar L
  "M 415 340 L 415 310", // side pillar R
];

// Horizon hairline.
const HORIZON = "M 0 340 L 600 340";

// Window-dot accents (small fill circles).
const WINDOWS: Array<{ cx: number; cy: number }> = [
  { cx: 200, cy: 200 },
  { cx: 200, cy: 220 },
  { cx: 200, cy: 240 },
  { cx: 308, cy: 230 },
  { cx: 308, cy: 250 },
  { cx: 170, cy: 250 },
  { cx: 505, cy: 240 },
  { cx: 505, cy: 260 },
];

export default function BrisbaneSkyline() {
  const allPaths = [
    ...BACK_LAYER.map((d) => ({ d, opacity: 0.3 })),
    ...MID_LAYER.map((d) => ({ d, opacity: 0.55 })),
    ...FOREGROUND_TOWER.map((d) => ({ d, opacity: 0.9 })),
    ...FOREGROUND_BRIDGE.map((d) => ({ d, opacity: 0.9 })),
  ];

  return (
    <g
      stroke="currentColor"
      strokeWidth="1.25"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="text-white"
    >
      {/* Horizon hairline */}
      <motion.path
        d={HORIZON}
        variants={strokeDraw}
        custom={0}
        className="text-white/15"
      />
      {/* Buildings + landmarks */}
      {allPaths.map(({ d, opacity }, i) => (
        <motion.path
          key={i}
          d={d}
          variants={strokeDraw}
          custom={i + 1}
          style={{ opacity }}
        />
      ))}
      {/* Window dots */}
      {WINDOWS.map((w, i) => (
        <motion.circle
          key={`w-${i}`}
          cx={w.cx}
          cy={w.cy}
          r={1}
          fill="currentColor"
          className="text-white/40"
          stroke="none"
          variants={strokeDraw}
          custom={allPaths.length + 2 + i}
        />
      ))}
    </g>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/skyline/brisbane-skyline.tsx
git commit -m "$(cat <<'EOF'
feat(locations): add BrisbaneSkyline SVG with three-tier depth

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 5: Create `location-pin.tsx`

**Files:**
- Create: `app/components/locations/skyline/location-pin.tsx`

Self-contained animated pin: outer ring, pulsing halo (looping), inner dot, hover-revealed chip. Active pins show the chip by default.

- [ ] **Step 1: Create the file**

Create `app/components/locations/skyline/location-pin.tsx` with:

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

export type LocationPinProps = {
  x: string; // e.g. "28%"
  y: string; // e.g. "32%"
  label: string;
  active?: boolean;
  pulseDelay?: number;
};

export default function LocationPin({
  x,
  y,
  label,
  active = false,
  pulseDelay = 0,
}: LocationPinProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 group"
      style={{ left: x, top: y }}
    >
      {/* Pulsing halo (skipped when reduced motion) */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-white/40 pointer-events-none"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{
            duration: 1.8,
            delay: pulseDelay,
            repeat: Infinity,
            ease: "easeOut",
          }}
          style={{ height: 32, width: 32 }}
        />
      )}

      {/* Outer ring */}
      <motion.button
        type="button"
        aria-label={`Pickup location: ${label}`}
        className="relative h-8 w-8 rounded-full bg-white/10 ring-1 ring-white/30 backdrop-blur-sm flex items-center justify-center transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <span className="h-2 w-2 rounded-full bg-white" aria-hidden />
      </motion.button>

      {/* Label chip: visible by default if active; otherwise on hover/focus */}
      <span
        className={`absolute top-1/2 -translate-y-1/2 left-full ml-3 whitespace-nowrap rounded-full bg-white text-black px-2 py-0.5 text-[10px] font-medium shadow-sm transition-opacity duration-200 ${
          active
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/skyline/location-pin.tsx
git commit -m "$(cat <<'EOF'
feat(locations): add LocationPin with pulsing halo and hover chip

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 6: Create `skyline-illustration.tsx`

**Files:**
- Create: `app/components/locations/skyline-illustration.tsx`

Composes the right-column visual: container aspect ratio, topo-mesh, bloom behind tallest tower, outer `<svg>` wrapping the skyline paths, pins, and the dashed route trace.

- [ ] **Step 1: Create the file**

Create `app/components/locations/skyline-illustration.tsx` with:

```tsx
"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import BrisbaneSkyline from "./skyline/brisbane-skyline";
import LocationPin, { type LocationPinProps } from "./skyline/location-pin";
import TopoMesh from "./skyline/topo-mesh";
import { staggerContainer } from "@/app/lib/motion";

type SkylineIllustrationProps = {
  pins: Array<Omit<LocationPinProps, "pulseDelay">>;
};

const traceDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 2, ease: "easeInOut" },
      opacity: { duration: 0.3 },
    },
  },
};

export default function SkylineIllustration({ pins }: SkylineIllustrationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative w-full aspect-[5/4] lg:aspect-[4/3]">
      {/* Topo mesh backdrop */}
      <div className="absolute inset-0 hidden lg:block text-white">
        <TopoMesh />
      </div>

      {/* Light bloom behind tallest tower */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: prefersReducedMotion ? 0.45 : [0, 0.55, 0.45] }}
        transition={{
          duration: prefersReducedMotion ? 0.001 : 1.8,
          delay: prefersReducedMotion ? 0 : 0.95,
          times: prefersReducedMotion ? undefined : [0, 0.55, 1],
        }}
        className="absolute pointer-events-none"
        style={{
          left: "28%",
          top: "30%",
          width: "35%",
          height: "45%",
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.22), transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      {/* Skyline SVG with per-path stagger via parent variants */}
      <motion.svg
        viewBox="0 0 600 400"
        className="absolute inset-0 w-full h-full"
        initial="hidden"
        animate="visible"
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.95,
        })}
        aria-hidden
      >
        <BrisbaneSkyline />

        {/* Dashed route trace connecting pins. Hand-curved path. */}
        {!prefersReducedMotion && (
          <motion.path
            d="M 168 128 Q 280 100 348 192 Q 410 220 468 152"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 4"
            fill="none"
            className="text-white/20"
            variants={traceDraw}
            transition={{ delay: 2.4 }}
          />
        )}
      </motion.svg>

      {/* Pins layered on top. Mobile hides the middle pin. */}
      {pins.map((pin, i) => {
        const isMiddle = i === 1;
        return (
          <div
            key={pin.label}
            className={isMiddle ? "hidden lg:block" : ""}
          >
            <LocationPin {...pin} pulseDelay={i * 0.9} />
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/skyline-illustration.tsx
git commit -m "$(cat <<'EOF'
feat(locations): compose SkylineIllustration container

Layers topo-mesh, bloom, skyline SVG, route trace, and location pins
with staggered stroke-draw entrance.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 7: Create `hero-breadcrumb.tsx`

**Files:**
- Create: `app/components/locations/hero-breadcrumb.tsx`

- [ ] **Step 1: Create the file**

Create `app/components/locations/hero-breadcrumb.tsx` with:

```tsx
"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { fadeUp } from "@/app/lib/motion";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type HeroBreadcrumbProps = {
  items: BreadcrumbItem[];
  variants?: Variants;
};

export default function HeroBreadcrumb({
  items,
  variants = fadeUp,
}: HeroBreadcrumbProps) {
  return (
    <motion.nav
      aria-label="Breadcrumb"
      variants={variants}
      className="text-[12px] sm:text-[13px] font-medium tracking-wide text-white/50"
    >
      <ol className="flex items-center flex-wrap gap-2">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-white/80 transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "text-white/80" : ""}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span aria-hidden className="text-white/30">
                  →
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </motion.nav>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/hero-breadcrumb.tsx
git commit -m "$(cat <<'EOF'
feat(locations): add HeroBreadcrumb component

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 8: Create `hero-trust-strip.tsx`

**Files:**
- Create: `app/components/locations/hero-trust-strip.tsx`

- [ ] **Step 1: Create the file**

Create `app/components/locations/hero-trust-strip.tsx` with:

```tsx
"use client";

import { Car, MapPin, Clock, type LucideIcon } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { fadeUp } from "@/app/lib/motion";

type StatIcon = "car" | "pin" | "clock";

export type TrustStat = {
  label: string;
  icon: StatIcon;
};

type HeroTrustStripProps = {
  stats: TrustStat[];
  variants?: Variants;
};

const ICON_MAP: Record<StatIcon, LucideIcon> = {
  car: Car,
  pin: MapPin,
  clock: Clock,
};

export default function HeroTrustStrip({
  stats,
  variants = fadeUp,
}: HeroTrustStripProps) {
  return (
    <motion.ul
      variants={variants}
      className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] sm:text-[13px] text-white/55"
    >
      {stats.map((stat, i) => {
        const Icon = ICON_MAP[stat.icon];
        return (
          <li key={`${stat.label}-${i}`} className="flex items-center gap-2">
            <Icon size={13} className="text-white/45" aria-hidden />
            <span>{stat.label}</span>
            {i < stats.length - 1 && (
              <span
                aria-hidden
                className="h-3 w-px bg-white/15 ml-3 hidden sm:inline-block"
              />
            )}
          </li>
        );
      })}
    </motion.ul>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/hero-trust-strip.tsx
git commit -m "$(cat <<'EOF'
feat(locations): add HeroTrustStrip component

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 9: Create `hero-search.tsx`

**Files:**
- Create: `app/components/locations/hero-search.tsx`

Glass card with 3 fields (pick-up date, drop-off date, vehicle type), right-edge search CTA, and quick-pick chips. Uses the `DatePicker` dark-inline variant from Task 2. Vehicle type is a native `<select>` styled to match.

- [ ] **Step 1: Create the file**

Create `app/components/locations/hero-search.tsx` with:

```tsx
"use client";

import { ArrowRight, Car } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { DatePicker } from "@/app/components/ui/Date-picker";
import { fadeUpIn, fadeUp, pressable } from "@/app/lib/motion";

type HeroSearchProps = {
  quickPicks: string[];
  containerVariants?: Variants;
  chipsVariants?: Variants;
};

export default function HeroSearch({
  quickPicks,
  containerVariants = fadeUpIn,
  chipsVariants = fadeUp,
}: HeroSearchProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-7 w-full max-w-xl">
      <motion.div
        variants={containerVariants}
        className="bg-white/8 backdrop-blur-xl rounded-2xl ring-1 ring-white/12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-stretch sm:divide-x divide-white/10 p-2">
          {/* Pick-up date */}
          <div className="flex-1 min-w-0">
            <DatePicker
              label="Pick-up"
              variant="dark-inline"
              placeholder="Select date"
            />
          </div>

          {/* Drop-off date */}
          <div className="flex-1 min-w-0">
            <DatePicker
              label="Drop-off"
              variant="dark-inline"
              placeholder="Select date"
            />
          </div>

          {/* Vehicle type */}
          <div className="flex-1 min-w-0 px-4 py-2.5 rounded-xl transition-colors focus-within:bg-white/6">
            <label
              htmlFor="vehicle-type"
              className="block text-[11px] text-white/50 mb-1 tracking-wide uppercase"
            >
              Vehicle
            </label>
            <div className="flex items-center gap-2">
              <Car size={14} className="text-white/45 shrink-0" aria-hidden />
              <select
                id="vehicle-type"
                defaultValue=""
                className="w-full bg-transparent outline-none text-[14px] text-white appearance-none cursor-pointer"
              >
                <option value="" className="text-black">
                  Any type
                </option>
                <option value="sedan" className="text-black">
                  Sedan
                </option>
                <option value="suv" className="text-black">
                  SUV
                </option>
                <option value="hatchback" className="text-black">
                  Hatchback
                </option>
                <option value="ute" className="text-black">
                  Ute
                </option>
                <option value="electric" className="text-black">
                  Electric
                </option>
              </select>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-end p-2 sm:pl-3">
            <motion.button
              type="button"
              aria-label="Find a car"
              variants={prefersReducedMotion ? undefined : pressable}
              initial="rest"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-black hover:bg-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ArrowRight size={16} strokeWidth={2.2} />
            </motion.button>
            <motion.button
              type="button"
              variants={prefersReducedMotion ? undefined : pressable}
              initial="rest"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="sm:hidden w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-medium text-[14px] py-3 hover:bg-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Find a car
              <ArrowRight size={14} strokeWidth={2.2} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Quick picks */}
      <motion.div
        variants={chipsVariants}
        className="mt-3 text-[12px] text-white/45 flex flex-wrap items-center gap-2"
      >
        <span>Popular:</span>
        {quickPicks.map((pick) => (
          <button
            key={pick}
            type="button"
            className="rounded-full ring-1 ring-white/15 px-2.5 py-1 text-white/70 hover:text-white hover:ring-white/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {pick}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/hero-search.tsx
git commit -m "$(cat <<'EOF'
feat(locations): add HeroSearch glass card with 3 fields and quick-picks

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 10: Create `brisbane-content.ts`

**Files:**
- Create: `app/components/locations/brisbane-content.ts`

Typed content constant — keeps Brisbane copy out of the page file and makes the `<Hero />` props contract explicit.

- [ ] **Step 1: Create the file**

Create `app/components/locations/brisbane-content.ts` with:

```ts
import type { BreadcrumbItem } from "./hero-breadcrumb";
import type { TrustStat } from "./hero-trust-strip";
import type { LocationPinProps } from "./skyline/location-pin";

export type LocationHeroContent = {
  breadcrumb: BreadcrumbItem[];
  eyebrow: string;
  headline: { line1: string; line2: string };
  subheading: string;
  stats: TrustStat[];
  quickPicks: string[];
  pins: Array<Omit<LocationPinProps, "pulseDelay">>;
};

export const BRISBANE_CONTENT: LocationHeroContent = {
  breadcrumb: [
    { label: "Car rental", href: "/" },
    { label: "Australia", href: "/locations" },
    { label: "Brisbane, QLD" },
  ],
  eyebrow: "LOCATION · AUSTRALIA",
  headline: {
    line1: "Car hire in",
    line2: "Brisbane, QLD",
  },
  subheading:
    "Discover our curated fleet across Brisbane — airport pickups, city-center drop-offs, and weekend escapes down the Gold Coast.",
  stats: [
    { label: "320+ vehicles available", icon: "car" },
    { label: "12 pickup points", icon: "pin" },
    { label: "24/7 support", icon: "clock" },
  ],
  quickPicks: ["Brisbane Airport", "South Bank", "Gold Coast"],
  pins: [
    { x: "28%", y: "32%", label: "CBD", active: true },
    { x: "58%", y: "48%", label: "South Bank" },
    { x: "78%", y: "38%", label: "Airport" },
  ],
};
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/brisbane-content.ts
git commit -m "$(cat <<'EOF'
feat(locations): add Brisbane content constant and LocationHeroContent type

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 11: Create `hero.tsx` (container)

**Files:**
- Modify (rewrite empty file): `app/components/locations/hero.tsx`

The orchestrator: wraps the section, renders all background atmosphere layers, the grid, and composes the 5 sub-components. Runs the top-level stagger timeline.

- [ ] **Step 1: Replace the file contents**

Replace the contents of `app/components/locations/hero.tsx` with:

```tsx
"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import HeroBreadcrumb from "./hero-breadcrumb";
import HeroSearch from "./hero-search";
import HeroTrustStrip from "./hero-trust-strip";
import SkylineIllustration from "./skyline-illustration";
import type { LocationHeroContent } from "./brisbane-content";
import {
  fadeIn,
  fadeUp,
  fadeUpIn,
  heroBloom,
  heroBreathe,
  speedStreak,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const STREAKS = [
  { top: "24%", width: 140, duration: 2.8, delay: 0.4, opacity: 0.22 },
  { top: "52%", width: 90, duration: 3.4, delay: 1.4, opacity: 0.14 },
  { top: "74%", width: 160, duration: 2.2, delay: 0.9, opacity: 0.18 },
] as const;

type HeroProps = {
  content: LocationHeroContent;
};

export default function Hero({ content }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={staggerContainer({
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      })}
      className="relative isolate bg-secondary text-white overflow-hidden min-h-[85vh] lg:min-h-[78vh] flex flex-col"
    >
      {/* Background: topo grid overlay (hidden on mobile for perf) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden sm:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 60% 50%, black 30%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 60% 50%, black 30%, transparent 85%)",
        }}
      />

      {/* Background: light bloom (shifted right toward skyline) */}
      <motion.div
        variants={pick(heroBloom)}
        animate={prefersReducedMotion ? "visible" : ["visible", "idle"]}
        className="pointer-events-none absolute -z-10"
        style={{
          right: "20%",
          top: "45%",
          transform: "translate(50%, -50%)",
          width: "40vw",
          height: "40vw",
          maxWidth: 640,
          maxHeight: 640,
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 45%, transparent 70%)",
          filter: "blur(20px)",
        }}
        aria-hidden
      />
      {/* Breathing wrapper for bloom */}
      <motion.div
        variants={pick(heroBreathe)}
        animate={prefersReducedMotion ? "visible" : "idle"}
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden
      />

      {/* Background: speed streaks on left half */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -z-10 overflow-hidden"
          aria-hidden
        >
          {STREAKS.map((s, i) => (
            <motion.div
              key={i}
              variants={speedStreak({
                duration: s.duration,
                delay: s.delay,
                opacity: s.opacity,
              })}
              initial="hidden"
              animate="visible"
              className="absolute h-px will-change-transform"
              style={{
                top: s.top,
                width: s.width,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)",
                boxShadow: "0 0 8px rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      )}

      {/* Background: left-edge vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[8vw] -z-10"
        style={{
          background: "linear-gradient(90deg, rgba(0,0,0,0.5), transparent)",
        }}
      />

      {/* Background: soft top-bottom overlay for depth */}
      <motion.div
        variants={pick(fadeIn)}
        className="absolute inset-0 bg-linear-to-b from-secondary/30 via-transparent to-secondary/60 -z-10"
        aria-hidden
      />

      {/* Background: bottom fade to hand off into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-secondary to-transparent -z-10"
      />

      {/* Content container */}
      <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20">
        {/* Breadcrumb */}
        <HeroBreadcrumb
          items={content.breadcrumb}
          variants={pick(fadeUp)}
        />

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Eyebrow tag */}
            <motion.div
              variants={pick(fadeUp)}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full ring-1 ring-white/15 bg-white/5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-white/70">
                {content.eyebrow}
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={staggerContainer({
                staggerChildren: prefersReducedMotion ? 0 : 0.12,
                delayChildren: prefersReducedMotion ? 0 : 0.1,
              })}
              className="font-bold tracking-tight text-white text-[32px] sm:text-[44px] lg:text-[60px] leading-[1.05] max-w-xl lg:max-w-2xl mt-5"
            >
              <motion.span variants={pick(fadeUp)} className="block">
                {content.headline.line1}
              </motion.span>
              <motion.span
                variants={pick(fadeUp)}
                className="block bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent"
              >
                {content.headline.line2}
              </motion.span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={pick(fadeUp)}
              className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.6] text-white/65 max-w-md lg:max-w-lg"
            >
              {content.subheading}
            </motion.p>

            {/* Search card */}
            <HeroSearch
              quickPicks={content.quickPicks}
              containerVariants={pick(fadeUpIn)}
              chipsVariants={pick(fadeUp)}
            />

            {/* Trust strip */}
            <HeroTrustStrip
              stats={content.stats}
              variants={pick(fadeUp)}
            />
          </div>

          {/* Right column: skyline */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="max-h-[240px] lg:max-h-none overflow-hidden lg:overflow-visible">
              <SkylineIllustration pins={content.pins} />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/locations/hero.tsx
git commit -m "$(cat <<'EOF'
feat(locations): compose Hero container with background atmosphere and grid

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 12: Wire Brisbane hero into `/locations` page

**Files:**
- Modify: `app/locations/page.tsx`

- [ ] **Step 1: Replace the file contents**

Replace the contents of `app/locations/page.tsx` with:

```tsx
import Hero from "../components/locations/hero";
import { BRISBANE_CONTENT } from "../components/locations/brisbane-content";

export default function Locations() {
  return (
    <main className="bg-white">
      <Hero content={BRISBANE_CONTENT} />
    </main>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add app/locations/page.tsx
git commit -m "$(cat <<'EOF'
feat(locations): render Brisbane hero on /locations page

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 13: Verify in the browser

**Files:** none (manual verification).

- [ ] **Step 1: Start the dev server**

Run: `npm run dev`
Expected: server starts, typically on `http://localhost:3000`. If port 3000 is taken, Next.js reports the port it bound to.

- [ ] **Step 2: Open `/locations` and check desktop at 1440px**

Navigate to `http://localhost:3000/locations`.

Visual checklist at 1440px wide:
- Breadcrumb visible at top, last crumb brighter than the rest.
- Eyebrow chip pulses gently, "LOCATION · AUSTRALIA".
- H1 reveals over ~1 second, line 2 has a subtle white-to-white/70 gradient.
- Search card is glass/translucent over the dark background, 3 fields + circular arrow CTA visible.
- Quick-pick chips below card: `Popular: Brisbane Airport · South Bank · Gold Coast`.
- Trust strip shows 3 stats with icons and vertical dividers.
- Right side: skyline draws itself line-by-line, 3 pins fade in with pulsing halos, dashed route trace draws across after.
- Background: faint topo grid visible in center, a soft bloom behind the skyline, occasional thin speed streaks on the left.
- Bottom fades smoothly into black.

- [ ] **Step 3: Resize to 1024px**

Checklist:
- Grid still side-by-side (col-span-7 / col-span-5).
- No horizontal scroll.
- All text readable, nothing clipped.

- [ ] **Step 4: Resize to 768px**

Checklist:
- Grid collapses to single column; skyline sits above text.
- Skyline height clamped (~240 px); middle pin (South Bank) hidden.
- Search card stacks vertically; fields are full-width; CTA becomes a full-width pill below the fields (label `Find a car`).
- No horizontal scroll.

- [ ] **Step 5: Resize to 375px**

Checklist:
- All above still holds.
- Touch targets on the search CTA, quick-pick chips, and pins are ≥44×44 px (pins are 32 px visual — verify hit box extends to outer ring; if too small, note as a fix but this passes per spec since the visual outer ring is the tap target and visually 32 px; if QA requires 44 px, increase outer ring to `h-11 w-11` and adjust inner dot/halo accordingly).
- No horizontal scroll.

- [ ] **Step 6: Keyboard tab order**

Press Tab from the top of the page. Expected sequence on `/locations`:
- Navbar links (existing behavior)
- Breadcrumb links (`Car rental`, `Australia`)
- Pick-up date trigger
- Drop-off date trigger
- Vehicle `<select>`
- Search CTA button
- Quick-pick chips (3 of them)
- Location pin buttons (3 on desktop, 2 on mobile)

Each should show a visible focus ring. If any skip or ring is missing, note it.

- [ ] **Step 7: Reduced motion check**

In DevTools → Rendering → enable "Emulate CSS media feature prefers-reduced-motion: reduce". Reload.

Checklist:
- No entrance animations (everything visible immediately).
- Speed streaks gone.
- Pin halos not pulsing.
- Skyline lines visible immediately (no stroke-draw).
- Bloom static (no breathing).
- Eyebrow dot still pulses via `animate-pulse` Tailwind class — this is acceptable (Tailwind's `animate-pulse` is opacity-only and gentle); if a reviewer objects, swap for a conditional class tied to `prefersReducedMotion`.

- [ ] **Step 8: Contrast spot-check**

Using DevTools color picker, verify:
- `text-white/65` on `#000000`: should show contrast ≥4.5:1.
- `text-white/55` on `#000000`: may read lower than 4.5:1. If so, raise to `text-white/70` in `hero-trust-strip.tsx`.
- `text-white/45` icons: WCAG treats icons as non-text; 3:1 minimum — should pass.
- `text-white/80` active breadcrumb on `#000000`: should easily pass.

If any text fails, raise opacity until it passes and commit as a separate fix.

- [ ] **Step 9: Console/build check**

Run: `npm run build`
Expected: build succeeds, no TypeScript errors, no runtime warnings about missing keys or invalid props.

If the build fails or warns, fix the issue before declaring the task complete.

- [ ] **Step 10: Commit any adjustments**

If Steps 7–9 required fixes, commit them:

```bash
git add -A
git commit -m "$(cat <<'EOF'
fix(locations): tune hero contrast and reduced-motion edge cases

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

If nothing needed fixing, skip this step.

---

## Self-Review Summary

**Spec coverage:**
- §2 Brand constraints → Tasks 3–11 use only brand tokens; `strokeDraw` is the sole motion addition (Task 1).
- §3 Layout & grid → Task 11 (section wrapper, grid, containers).
- §4 Content & typography → Task 11 (eyebrow, H1, subheading), Task 7 (breadcrumb), Task 8 (trust strip).
- §5 Search card → Task 2 (dark-inline DatePicker variant), Task 9 (HeroSearch).
- §6 Skyline illustration → Tasks 3, 4, 5, 6.
- §7 Background atmosphere → Task 11 (all 6 layers).
- §8 Motion choreography → Tasks 1, 4, 6, 11. Timeline preserved via staggerContainer with per-stage delays.
- §9 Component architecture → file layout matches §9.1–§9.5 exactly.
- §10 Out of scope → respected; no dynamic routing, no CMS, no new fonts.
- §11 Verification checklist → Task 13 Steps 2–9 cover each item.

**Placeholders:** none. All code blocks are complete and ready to paste.

**Type consistency:**
- `LocationPinProps` defined in Task 5; reused in Task 6 (`SkylineIllustration`), Task 10 (`LocationHeroContent`).
- `BreadcrumbItem` defined in Task 7; reused in Task 10.
- `TrustStat` defined in Task 8; reused in Task 10.
- `LocationHeroContent` defined in Task 10; consumed by Task 11 (`HeroProps`) and Task 12 (page).
- `strokeDraw` defined in Task 1; consumed in Task 4.
- `dark-inline` variant added in Task 2; consumed in Task 9.
