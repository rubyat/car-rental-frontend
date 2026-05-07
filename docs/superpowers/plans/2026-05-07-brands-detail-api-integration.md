# Brand Detail Page — API Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all hardcoded/generic brand content on the brand detail page with live data from `GET /frontend/brands/{slug}`.

**Architecture:** Add a `getBrandBySlug()` fetcher and `BrandDetailDto`/`BrandDetail` types to the existing brands API module, update component prop types to remove dependency on `app/lib/data/brands.ts`, then wire the page to call the new fetcher. Delete the now-unused static data file.

**Tech Stack:** Next.js (App Router, async Server Components), TypeScript, existing `apiRequest` client in `app/lib/api/client.ts`, `storageImageUrl` from `app/lib/api/image-url.ts`.

---

## File Map

| Action | File | Responsibility |
|--------|------|----------------|
| Modify | `app/lib/api/brands/types.ts` | Add `BrandDetailDto`, `BrandDetailApiResponse`, `BrandDetail` |
| Modify | `app/lib/api/brands/map.ts` | Add `mapBrandDetailToUi()` |
| Modify | `app/lib/api/brands/index.ts` | Add `getBrandBySlug()`, export new types |
| Modify | `app/components/brands/brand-hero.tsx` | Replace `BrandPageData` prop with local type |
| Modify | `app/components/brands/brand-highlights.tsx` | Loosen 3-tuple to `{ title; body }[]`, remove data/brands import |
| Modify | `app/components/brands/brand-experience.tsx` | Replace `BrandExperience` prop with local type, remove data/brands import |
| Modify | `app/components/brands/rental-showcase.tsx` | Loosen 3-tuple to `{ name; description }[]`, remove data/brands import |
| Modify | `app/components/brands/brand-car-listing.tsx` | Replace `BrandCarCard` prop with local type, remove data/brands import |
| Modify | `app/brands/[slug]/page.tsx` | Call `getBrandBySlug`, wire all components, remove generic helpers |
| Delete | `app/lib/data/brands.ts` | Fully removed once all imports are gone |

---

## Task 1: Add types to `app/lib/api/brands/types.ts`

**Files:**
- Modify: `app/lib/api/brands/types.ts`

- [ ] **Step 1: Open the file and append the new types**

The existing content stays unchanged. Append the following at the bottom of `app/lib/api/brands/types.ts`:

```ts
// ── Brand Detail ────────────────────────────────────────────────────────────

export type BrandDetailHeroDto = {
  tagline: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
};

export type BrandDetailAboutDto = {
  tagline: string;
  description: string;
  description2: string;
};

export type BrandDetailStatsDto = {
  price: string;
  model_available: string;
  total_seat: string;
  support: string;
};

export type BrandDetailHighlightDto = {
  title: string;
  body: string;
};

export type BrandDetailExperienceDto = {
  heading: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
};

export type BrandDetailShowcaseItemDto = {
  name: string;
  description: string;
};

export type BrandDetailDto = {
  id: number;
  name: string;
  slug: string;
  logo: string;
  logo_url: string;
  is_active: boolean;
  sort_order: number;
  hero: BrandDetailHeroDto;
  about: BrandDetailAboutDto;
  stats: BrandDetailStatsDto;
  highlights: BrandDetailHighlightDto[];
  experience: BrandDetailExperienceDto;
  rental_showcase: BrandDetailShowcaseItemDto[];
  seo: {
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
    canonical_url: string;
    og_type: string;
    search_indexing: boolean;
    og_image: string | null;
    og_image_url: string | null;
  };
  created_at: string;
  updated_at: string;
};

export type BrandDetailApiResponse = {
  success: boolean;
  message: string;
  data: BrandDetailDto;
};

/** Normalized brand detail shape for UI consumption */
export type BrandDetail = {
  id: number;
  name: string;
  slug: string;
  logoSrc: string;
  hero: {
    tagline: string;
    description: string;
    image: { url: string; alt: string };
  };
  about: {
    tagline: string;
    description: string;
    description2: string;
  };
  stats: {
    price: string;
    modelAvailable: string;
    totalSeat: string;
    support: string;
  };
  highlights: { title: string; body: string }[];
  experience: {
    heading: string;
    description: string;
    image: { url: string; alt: string };
  };
  rentalShowcase: { name: string; description: string }[];
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors (new types are additive).

- [ ] **Step 3: Commit**

```bash
git add app/lib/api/brands/types.ts
git commit -m "feat(brands): add BrandDetailDto and BrandDetail types"
```

---

## Task 2: Add `mapBrandDetailToUi` to `app/lib/api/brands/map.ts`

**Files:**
- Modify: `app/lib/api/brands/map.ts`

- [ ] **Step 1: Open `app/lib/api/brands/map.ts` and update the imports**

Replace the current import line:

```ts
import type { BrandDto, BrandListItem } from "./types";
```

With:

```ts
import type { BrandDto, BrandListItem, BrandDetailDto, BrandDetail } from "./types";
```

- [ ] **Step 2: Append `mapBrandDetailToUi` at the bottom of the file**

```ts
function resolveImageUrl(imageUrl: string | undefined, imagePath: string | undefined): string {
  const raw = imageUrl?.trim() || (imagePath ? storageImageUrl(imagePath) : "");
  return raw ? normalizeUrl(raw) : "";
}

export function mapBrandDetailToUi(dto: BrandDetailDto): BrandDetail {
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
    logoSrc: resolveImageUrl(dto.logo_url, dto.logo),
    hero: {
      tagline: dto.hero.tagline,
      description: dto.hero.description,
      image: {
        url: resolveImageUrl(dto.hero.image_url, dto.hero.image),
        alt: dto.hero.image_alt,
      },
    },
    about: {
      tagline: dto.about.tagline,
      description: dto.about.description,
      description2: dto.about.description2,
    },
    stats: {
      price: dto.stats.price,
      modelAvailable: dto.stats.model_available,
      totalSeat: dto.stats.total_seat,
      support: dto.stats.support,
    },
    highlights: dto.highlights.map((h) => ({ title: h.title, body: h.body })),
    experience: {
      heading: dto.experience.heading,
      description: dto.experience.description,
      image: {
        url: resolveImageUrl(dto.experience.image_url, dto.experience.image),
        alt: dto.experience.image_alt,
      },
    },
    rentalShowcase: dto.rental_showcase.map((m) => ({
      name: m.name,
      description: m.description,
    })),
  };
}
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add app/lib/api/brands/map.ts
git commit -m "feat(brands): add mapBrandDetailToUi mapper"
```

---

## Task 3: Add `getBrandBySlug` to `app/lib/api/brands/index.ts`

**Files:**
- Modify: `app/lib/api/brands/index.ts`

- [ ] **Step 1: Update the import line at the top of `app/lib/api/brands/index.ts`**

Replace:

```ts
import { mapBrandToListItem } from "./map";
import type { BrandDto, BrandListItem, BrandsApiResponse } from "./types";

export type { BrandDto, BrandListItem, BrandsApiResponse } from "./types";
```

With:

```ts
import { mapBrandToListItem, mapBrandDetailToUi } from "./map";
import type { BrandDto, BrandListItem, BrandsApiResponse, BrandDetailApiResponse, BrandDetail } from "./types";

export type { BrandDto, BrandListItem, BrandsApiResponse, BrandDetail } from "./types";
```

- [ ] **Step 2: Append `getBrandBySlug` at the bottom of the file**

```ts
/**
 * Fetches a single brand by slug from `GET /frontend/brands/{slug}`.
 * Throws ApiError (status 404) when the brand is not found or the API returns success=false.
 */
export async function getBrandBySlug(slug: string): Promise<BrandDetail> {
  const res = await apiRequest<BrandDetailApiResponse>(`/frontend/brands/${slug}`, { method: "GET" });
  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from brand detail API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Brand not found", { status: 404, body: { message: res.message } });
  }
  return mapBrandDetailToUi(res.data);
}
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add app/lib/api/brands/index.ts
git commit -m "feat(brands): add getBrandBySlug API fetcher"
```

---

## Task 4: Update `BrandHero` component prop type

**Files:**
- Modify: `app/components/brands/brand-hero.tsx`

The component currently imports `BrandPageData` from `app/lib/data/brands` and uses:
- `brand.name`
- `brand.heroTagline`
- `brand.heroDescription`
- `brand.logoSrc`

We replace the imported type with a local inline type that matches what the page will pass.

- [ ] **Step 1: Replace the import and prop type in `app/components/brands/brand-hero.tsx`**

Remove this line:
```ts
import type { BrandPageData } from "@/app/lib/data/brands";
```

Replace the `BrandHeroProps` type:
```ts
// Before
type BrandHeroProps = {
  brand: BrandPageData;
  quickPicks?: string[];
};
```
With:
```ts
type BrandHeroBrand = {
  name: string;
  logoSrc: string;
  heroTagline: string;
  heroDescription: string;
};

type BrandHeroProps = {
  brand: BrandHeroBrand;
  quickPicks?: string[];
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors (the shape is structurally identical to what the component was already using from `BrandPageData`).

- [ ] **Step 3: Commit**

```bash
git add app/components/brands/brand-hero.tsx
git commit -m "refactor(brand-hero): replace BrandPageData prop with local type"
```

---

## Task 5: Update `BrandHighlights` component prop type

**Files:**
- Modify: `app/components/brands/brand-highlights.tsx`

Currently imports `BrandHighlight` and enforces a 3-tuple. We loosen to `{ title: string; body: string }[]`.

- [ ] **Step 1: Edit `app/components/brands/brand-highlights.tsx`**

Remove this line:
```ts
import type { BrandHighlight } from "@/app/lib/data/brands";
```

Replace the `BrandHighlightsProps` type:
```ts
// Before
type BrandHighlightsProps = {
  name: string;
  highlights: [BrandHighlight, BrandHighlight, BrandHighlight];
};
```
With:
```ts
type BrandHighlightsProps = {
  name: string;
  highlights: { title: string; body: string }[];
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/brands/brand-highlights.tsx
git commit -m "refactor(brand-highlights): loosen highlights prop to plain array"
```

---

## Task 6: Update `BrandExperienceSection` component prop type

**Files:**
- Modify: `app/components/brands/brand-experience.tsx`

Currently imports `BrandExperience` and uses `experience.image.url` / `experience.image.alt`. We keep the nested `image` shape and just replace the import with a local type.

- [ ] **Step 1: Edit `app/components/brands/brand-experience.tsx`**

Remove this line:
```ts
import type { BrandExperience } from "@/app/lib/data/brands";
```

Replace the `BrandExperienceProps` type:
```ts
// Before
type BrandExperienceProps = {
  experience: BrandExperience;
};
```
With:
```ts
type BrandExperienceProps = {
  experience: {
    heading: string;
    description: string;
    image: { url: string; alt: string };
  };
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors (component body already uses `experience.image.url` and `experience.image.alt`).

- [ ] **Step 3: Commit**

```bash
git add app/components/brands/brand-experience.tsx
git commit -m "refactor(brand-experience): replace BrandExperience prop with local type"
```

---

## Task 7: Update `RentalShowcase` component prop type

**Files:**
- Modify: `app/components/brands/rental-showcase.tsx`

Currently imports `RentalShowcaseModel` and enforces a 3-tuple. We loosen to a plain array.

- [ ] **Step 1: Edit `app/components/brands/rental-showcase.tsx`**

Remove this line:
```ts
import type { RentalShowcaseModel } from "@/app/lib/data/brands";
```

Replace the `RentalShowcaseProps` type:
```ts
// Before
type RentalShowcaseProps = {
  name: string;
  models: [RentalShowcaseModel, RentalShowcaseModel, RentalShowcaseModel];
};
```
With:
```ts
type RentalShowcaseProps = {
  name: string;
  models: { name: string; description: string }[];
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/brands/rental-showcase.tsx
git commit -m "refactor(rental-showcase): loosen models prop to plain array"
```

---

## Task 8: Update `BrandCarListing` component prop type

**Files:**
- Modify: `app/components/brands/brand-car-listing.tsx`

Currently imports `BrandCarCard` from `app/lib/data/brands`. We inline a local type.

- [ ] **Step 1: Edit `app/components/brands/brand-car-listing.tsx`**

Remove this line:
```ts
import type { BrandCarCard } from "@/app/lib/data/brands";
```

Add a local type above `CarCard`:
```ts
type BrandCarCard = {
  id: string;
  name: string;
  image: { url: string; alt: string };
  pricePerDay: number;
  transmission: "Automatic" | "Manual";
  seats: number;
  category: string;
  mileage?: string;
  fuel?: string;
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/brands/brand-car-listing.tsx
git commit -m "refactor(brand-car-listing): inline BrandCarCard type, remove data/brands import"
```

---

## Task 9: Rewrite `app/brands/[slug]/page.tsx`

**Files:**
- Modify: `app/brands/[slug]/page.tsx`

This task replaces the entire page body. The new version calls `getBrandBySlug(slug)` and passes all data directly to components.

- [ ] **Step 1: Replace the full content of `app/brands/[slug]/page.tsx`**

```tsx
import { notFound } from "next/navigation";

import { getBrands } from "@/app/lib/api/brands";
import { getBrandBySlug } from "@/app/lib/api/brands";
import { BrandHero } from "@/app/components/brands/brand-hero";
import { AboutCarBrand } from "@/app/components/brands/about-car-brand";
import { BrandHighlights } from "@/app/components/brands/brand-highlights";
import { BrandExperienceSection } from "@/app/components/brands/brand-experience";
import { RentalShowcase } from "@/app/components/brands/rental-showcase";
import { BrandCarListing } from "@/app/components/brands/brand-car-listing";

type BrandPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const brands = await getBrands();
    return brands.map((b) => ({ slug: b.slug }));
  } catch {
    return [];
  }
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;

  let brand;
  try {
    brand = await getBrandBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <main>
      {/* 1. Hero */}
      <BrandHero
        brand={{
          name: brand.name,
          logoSrc: brand.logoSrc,
          heroTagline: brand.hero.tagline,
          heroDescription: brand.hero.description,
        }}
      />

      {/* 2. Car listing grid — no vehicle API yet */}
      <BrandCarListing brandName={brand.name} cars={[]} />

      {/* 3. About — "Drive a {name}" */}
      <AboutCarBrand
        name={brand.name}
        tagline={brand.about.tagline}
        description={brand.about.description}
        description2={brand.about.description2}
        stats={[
          { value: brand.stats.price, prefix: "$", suffix: "/day", label: "Starting from" },
          { value: brand.stats.modelAvailable, label: "Models available" },
          { value: brand.stats.totalSeat, label: "Seats up to" },
          { value: brand.stats.support, label: "Roadside support" },
        ]}
      />

      {/* 4. Feature highlights */}
      <BrandHighlights name={brand.name} highlights={brand.highlights} />

      {/* 5. Experience */}
      <BrandExperienceSection experience={brand.experience} />

      {/* 6. Top rental models showcase */}
      <RentalShowcase name={brand.name} models={brand.rentalShowcase} />
    </main>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/brands/[slug]/page.tsx
git commit -m "feat(brands): wire brand detail page to live API data"
```

---

## Task 10: Delete `app/lib/data/brands.ts`

**Files:**
- Delete: `app/lib/data/brands.ts`

- [ ] **Step 1: Confirm no remaining imports**

Run:
```bash
grep -r "lib/data/brands" app/
```

Expected: zero matches. If any appear, fix those imports first before proceeding.

- [ ] **Step 2: Delete the file**

```bash
rm app/lib/data/brands.ts
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: delete static brands data file, fully replaced by API"
```

---

## Task 11: Smoke test in the browser

**Files:** none (verification only)

- [ ] **Step 1: Start the dev server**

```bash
npm run dev
```

- [ ] **Step 2: Navigate to a brand detail page**

Open `http://localhost:3000/brands/bmw` (or any slug returned by the brands list API).

Expected:
- Hero shows the tagline and description from the API (`brand.hero.tagline`, `brand.hero.description`)
- Logo image loads (white-inverted SVG from `brand.logoSrc`)
- About section shows `brand.about.tagline`, two description paragraphs, and the four stat counters
- Highlights section shows the three API highlights (title + body)
- Experience section shows the heading, description, and image from the API
- Rental showcase shows the model cards from the API
- Car listing shows the "No cars available" fallback message

- [ ] **Step 3: Navigate to a non-existent slug**

Open `http://localhost:3000/brands/nonexistent-brand`.

Expected: Next.js 404 page.

- [ ] **Step 4: Final commit if any fixes were needed**

```bash
git add -A
git commit -m "fix(brands): address smoke test findings"
```
