# Brand Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a `/brands/[slug]` dynamic page with a full brand hero and filtered car listing, starting with static mock data.

**Architecture:** `app/brands/[slug]/page.tsx` is a server component that looks up brand data by slug from a static mock map in `app/lib/data/brands.ts`. Because `next.config.ts` uses `output: "export"`, `generateStaticParams` must export all known slugs at build time; unknown slugs render a "not found" UI via a client component rather than `notFound()`. Components live in `app/components/brands/`.

**Tech Stack:** Next.js 16 App Router (static export), React 19, TypeScript, Tailwind CSS 4, Motion (Framer Motion), Swiper, Lucide Icons, next/image

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `app/lib/data/brands.ts` | Static mock data: brand metadata + car cards, keyed by slug |
| Create | `app/components/brands/brand-hero.tsx` | Hero section: background image, logo, tagline, description |
| Create | `app/components/brands/brand-car-listing.tsx` | Car grid: responsive card list, motion stagger |
| Create | `app/brands/[slug]/page.tsx` | Server component: slug lookup, `generateStaticParams`, layout |
| Modify | `app/components/home/RentByBrand.tsx` | Change `href` from `/?brand=…` to `/brands/[slug]` |

---

## Task 1: Static Mock Data

**Files:**
- Create: `app/lib/data/brands.ts`

- [ ] **Step 1: Create the mock data file**

```ts
// app/lib/data/brands.ts

export type BrandCarCard = {
  id: string;
  name: string;
  image: { url: string; alt: string };
  pricePerDay: number;
  transmission: "Automatic" | "Manual";
  seats: number;
  category: string;
};

export type BrandPageData = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logoSrc: string;
  heroImage: { url: string; alt: string };
  cars: BrandCarCard[];
};

export const BRAND_PAGE_DATA: Record<string, BrandPageData> = {
  toyota: {
    slug: "toyota",
    name: "Toyota",
    tagline: "Let's Go Places",
    description:
      "From reliable sedans to rugged SUVs, Toyota's lineup covers every road and every budget. Pick up your Toyota rental and drive with confidence.",
    logoSrc:
      "https://images.unsplash.com/photo-1625231338041-44f62d0bdf2a?auto=format&fit=crop&w=200&q=80",
    heroImage: {
      url: "https://images.unsplash.com/photo-1625231338041-44f62d0bdf2a?auto=format&fit=crop&w=2000&q=80",
      alt: "Toyota vehicles on the open road",
    },
    cars: [
      {
        id: "toyota-camry",
        name: "Toyota Camry",
        image: {
          url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
          alt: "Toyota Camry",
        },
        pricePerDay: 89,
        transmission: "Automatic",
        seats: 5,
        category: "Sedan",
      },
      {
        id: "toyota-rav4",
        name: "Toyota RAV4",
        image: {
          url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80",
          alt: "Toyota RAV4",
        },
        pricePerDay: 109,
        transmission: "Automatic",
        seats: 5,
        category: "SUV",
      },
      {
        id: "toyota-hilux",
        name: "Toyota HiLux",
        image: {
          url: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=80",
          alt: "Toyota HiLux",
        },
        pricePerDay: 129,
        transmission: "Manual",
        seats: 5,
        category: "Ute",
      },
    ],
  },
  bmw: {
    slug: "bmw",
    name: "BMW",
    tagline: "The Ultimate Driving Machine",
    description:
      "Experience precision engineering and luxury performance. Our BMW fleet brings you the thrill of driving in pure style.",
    logoSrc:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=200&q=80",
    heroImage: {
      url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2000&q=80",
      alt: "BMW on a winding mountain road",
    },
    cars: [
      {
        id: "bmw-3-series",
        name: "BMW 3 Series",
        image: {
          url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
          alt: "BMW 3 Series",
        },
        pricePerDay: 149,
        transmission: "Automatic",
        seats: 5,
        category: "Sedan",
      },
      {
        id: "bmw-x5",
        name: "BMW X5",
        image: {
          url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
          alt: "BMW X5",
        },
        pricePerDay: 199,
        transmission: "Automatic",
        seats: 5,
        category: "SUV",
      },
    ],
  },
};

/** All slugs with mock data — used in generateStaticParams */
export const BRAND_SLUGS = Object.keys(BRAND_PAGE_DATA);
```

- [ ] **Step 2: Commit**

```bash
git add app/lib/data/brands.ts
git commit -m "feat(brands): add static mock brand page data"
```

---

## Task 2: BrandHero Component

**Files:**
- Create: `app/components/brands/brand-hero.tsx`

- [ ] **Step 1: Create the hero component**

```tsx
// app/components/brands/brand-hero.tsx
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import type { BrandPageData } from "@/app/lib/data/brands";
import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";

type BrandHeroProps = {
  brand: BrandPageData;
};

export function BrandHero({ brand }: BrandHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-labelledby="brand-hero-heading" className="relative overflow-hidden bg-primary text-white">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={brand.heroImage.url}
          alt={brand.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80"
        />
      </div>

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.1 })}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-24 sm:py-32 lg:py-40"
      >
        {/* Logo */}
        <motion.div
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="relative h-14 w-20 sm:h-16 sm:w-24"
        >
          <Image
            src={brand.logoSrc}
            alt={`${brand.name} logo`}
            fill
            className="object-contain"
            unoptimized
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="mt-6 text-[12px] font-medium tracking-[0.2em] text-white/70 uppercase"
        >
          {brand.tagline}
        </motion.p>

        {/* Heading */}
        <motion.h1
          id="brand-hero-heading"
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="mt-3 text-[40px] sm:text-[56px] lg:text-[72px] font-bold uppercase tracking-tight leading-[1.0]"
        >
          {brand.name}
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="mt-5 max-w-lg text-[14px] sm:text-[15px] text-white/70 leading-[1.7]"
        >
          {brand.description}
        </motion.p>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/components/brands/brand-hero.tsx
git commit -m "feat(brands): add BrandHero component"
```

---

## Task 3: BrandCarListing Component

**Files:**
- Create: `app/components/brands/brand-car-listing.tsx`

- [ ] **Step 1: Create the car listing component**

```tsx
// app/components/brands/brand-car-listing.tsx
"use client";

import Image from "next/image";
import { Users, Gauge } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { BrandCarCard } from "@/app/lib/data/brands";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
  cardHover,
  cardImageHover,
} from "@/app/lib/motion";

const INSTANT = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type BrandCarListingProps = {
  brandName: string;
  cars: BrandCarCard[];
};

function CarCard({ car, reduced }: { car: BrandCarCard; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className="rounded-2xl p-1.5 pb-4 bg-white text-foreground shadow-[0_10px_30px_-18px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.28)] transition-shadow"
    >
      <motion.div
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex flex-col h-full"
      >
        {/* Image */}
        <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl">
          <motion.div
            variants={reduced ? undefined : cardImageHover}
            className="absolute inset-0"
          >
            <Image
              src={car.image.url}
              alt={car.image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
              unoptimized
            />
          </motion.div>
        </div>

        {/* Details */}
        <div className="mt-3 px-2 flex flex-col gap-2">
          <p className="text-[11px] font-medium tracking-[0.14em] text-foreground/50 uppercase">
            {car.category}
          </p>
          <h3 className="text-[16px] font-bold tracking-tight text-foreground leading-snug">
            {car.name}
          </h3>

          <div className="flex items-center gap-4 text-[12px] text-foreground/55">
            <span className="flex items-center gap-1.5">
              <Users size={13} strokeWidth={1.8} />
              {car.seats} seats
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge size={13} strokeWidth={1.8} />
              {car.transmission}
            </span>
          </div>

          <div className="mt-1 flex items-center justify-between">
            <span className="text-[18px] font-bold text-foreground">
              ${car.pricePerDay}
              <span className="text-[12px] font-normal text-foreground/50"> /day</span>
            </span>
            <button
              type="button"
              className="rounded-xl bg-primary px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
            >
              Book now
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function BrandCarListing({ brandName, cars }: BrandCarListingProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section
      aria-labelledby="brand-cars-heading"
      className="bg-tertiary py-16 sm:py-20 lg:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.07 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <motion.h2
          id="brand-cars-heading"
          variants={reduced ? INSTANT : fadeUpIn}
          className="text-[26px] sm:text-[30px] lg:text-[36px] font-bold tracking-tight text-foreground"
        >
          Available {brandName} Cars
        </motion.h2>

        {cars.length === 0 ? (
          <motion.p
            variants={reduced ? INSTANT : fadeUpIn}
            className="mt-6 text-[14px] text-foreground/55"
          >
            No cars available for this brand right now.
          </motion.p>
        ) : (
          <motion.div
            variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.07, delayChildren: reduced ? 0 : 0.05 })}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {cars.map((car) => (
              <CarCard key={car.id} car={car} reduced={reduced} />
            ))}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/components/brands/brand-car-listing.tsx
git commit -m "feat(brands): add BrandCarListing component"
```

---

## Task 4: Brand Page Route

**Files:**
- Create: `app/brands/[slug]/page.tsx`

- [ ] **Step 1: Create the page**

```tsx
// app/brands/[slug]/page.tsx

import { BRAND_PAGE_DATA, BRAND_SLUGS } from "@/app/lib/data/brands";
import { BrandHero } from "@/app/components/brands/brand-hero";
import { BrandCarListing } from "@/app/components/brands/brand-car-listing";

type BrandPageProps = {
  params: { slug: string };
};

/** Required for static export — tells Next.js which slugs to pre-render */
export function generateStaticParams() {
  return BRAND_SLUGS.map((slug) => ({ slug }));
}

export default function BrandPage({ params }: BrandPageProps) {
  const brand = BRAND_PAGE_DATA[params.slug];

  if (!brand) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-5 text-center">
        <h1 className="text-[32px] font-bold tracking-tight text-foreground">
          Brand not found
        </h1>
        <p className="mt-3 text-[14px] text-foreground/55">
          We couldn&apos;t find a brand matching &quot;{params.slug}&quot;.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
        >
          Back to home
        </a>
      </main>
    );
  }

  return (
    <main>
      <BrandHero brand={brand} />
      <BrandCarListing brandName={brand.name} cars={brand.cars} />
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/brands/[slug]/page.tsx
git commit -m "feat(brands): add /brands/[slug] dynamic page with generateStaticParams"
```

---

## Task 5: Update RentByBrand Link

**Files:**
- Modify: `app/components/home/RentByBrand.tsx`

- [ ] **Step 1: Update the href**

Find this line in `app/components/home/RentByBrand.tsx`:

```tsx
href={`/?brand=${encodeURIComponent(brand.slug)}`}
```

Replace it with:

```tsx
href={`/brands/${brand.slug}`}
```

- [ ] **Step 2: Verify the change looks right**

The full `<Link>` element should now look like:

```tsx
<Link
  href={`/brands/${brand.slug}`}
  className="w-full"
>
```

- [ ] **Step 3: Commit**

```bash
git add app/components/home/RentByBrand.tsx
git commit -m "feat(brands): update brand card links to /brands/[slug]"
```

---

## Task 6: Verify Build

- [ ] **Step 1: Run the dev server and test a brand page**

```bash
npm run dev
```

Open `http://localhost:3000/brands/toyota` — you should see the hero and car listing.
Open `http://localhost:3000/brands/bmw` — same.
Open `http://localhost:3000/brands/unknown-slug` — you should see the "Brand not found" message.

- [ ] **Step 2: Run a production build to confirm static export works**

```bash
npm run build
```

Expected: build completes with no errors. The output directory should contain `brands/toyota/index.html` and `brands/bmw/index.html`.

- [ ] **Step 3: Check the home page brand tiles**

Navigate to `http://localhost:3000` and click a brand tile — it should navigate to `/brands/<slug>`.

- [ ] **Step 4: Commit if any fixes were needed**

```bash
git add -A
git commit -m "fix(brands): address build issues"
```
