# Brand Detail Page — API Integration Design

**Date:** 2026-05-07  
**Status:** Approved

## Overview

Replace all hardcoded/generic brand content on `app/brands/[slug]/page.tsx` with live data from `GET /frontend/brands/{slug}`. Add a typed API layer following the existing brands module pattern.

---

## 1. New Types — `app/lib/api/brands/types.ts`

Add alongside existing `BrandDto`, `BrandListItem`, etc.

### Raw DTO

```ts
type BrandDetailHeroDto = {
  tagline: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
};

type BrandDetailAboutDto = {
  tagline: string;
  description: string;
  description2: string;
};

type BrandDetailStatsDto = {
  price: string;
  model_available: string;
  total_seat: string;
  support: string;
};

type BrandDetailHighlightDto = {
  title: string;
  body: string;
};

type BrandDetailExperienceDto = {
  heading: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
};

type BrandDetailShowcaseItemDto = {
  name: string;
  description: string;
};

type BrandDetailDto = {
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

type BrandDetailApiResponse = {
  success: boolean;
  message: string;
  data: BrandDetailDto;
};
```

### Normalized UI type

```ts
type BrandDetail = {
  id: number;
  name: string;
  slug: string;
  logoSrc: string;
  hero: {
    tagline: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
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
    imageUrl: string;
    imageAlt: string;
  };
  rentalShowcase: { name: string; description: string }[];
};
```

---

## 2. Mapper — `app/lib/api/brands/map.ts`

Add `mapBrandDetailToUi(dto: BrandDetailDto): BrandDetail`:

- `logoSrc`: prefer `dto.logo_url`, fallback to `storageImageUrl(dto.logo)`, normalize double-slashes (reuse existing `normalizeUrl`)
- `hero.imageUrl`: prefer `dto.hero.image_url`, fallback to `storageImageUrl(dto.hero.image)`
- `experience.imageUrl`: prefer `dto.experience.image_url`, fallback to `storageImageUrl(dto.experience.image)`
- `stats`: map `price`, `model_available` → `modelAvailable`, `total_seat` → `totalSeat`, `support` as-is
- `highlights`: pass through directly
- `rentalShowcase`: map from `dto.rental_showcase`

---

## 3. Fetcher — `app/lib/api/brands/index.ts`

Add `getBrandBySlug(slug: string): Promise<BrandDetail>`:

```ts
export async function getBrandBySlug(slug: string): Promise<BrandDetail> {
  const res = await apiRequest<BrandDetailApiResponse>(`/frontend/brands/${slug}`);
  if (!res?.success) throw new ApiError(res?.message || "Brand not found", { status: 404, body: null });
  return mapBrandDetailToUi(res.data);
}
```

- On HTTP 404 from the server, `apiRequest` already throws `ApiError` with `status: 404`
- On a non-success body, throw `ApiError` with status 404 so the page can call `notFound()`

---

## 4. Page — `app/brands/[slug]/page.tsx`

- Remove imports: `GENERIC_HIGHLIGHTS`, `buildGenericExperience`, `buildGenericRentalShowcase`, `BrandCarCard`, `cars as globalCars`
- Remove `globalCarsToBrandCards` helper function
- Replace the brand lookup block with a single `getBrandBySlug(slug)` call wrapped in try/catch → `notFound()`
- Map API data to component props:
  - `BrandHero`: pass `brand.hero.tagline`, `brand.hero.description`, `brand.hero.imageUrl/Alt`, `brand.logoSrc`
  - `AboutCarBrand`: pass `brand.about.tagline`, `brand.about.description`, `brand.about.description2`, stats rail
  - Stats rail: `{ value: brand.stats.price, prefix: "$", suffix: "/day", label: "Starting from" }`, `{ value: brand.stats.modelAvailable, label: "Models available" }`, `{ value: brand.stats.totalSeat, label: "Seats up to" }`, `{ value: brand.stats.support, label: "Roadside support" }`
  - `BrandHighlights`: pass `brand.highlights`
  - `BrandExperienceSection`: pass `brand.experience`
  - `RentalShowcase`: pass `brand.rentalShowcase`
  - `BrandCarListing`: pass empty `cars={[]}` for now (no vehicles API yet)
- `generateStaticParams` stays unchanged (still uses `getBrands()`)

**Note:** `BrandHero` currently expects a `BrandPageData` type. Its prop type will need updating to accept the new shape — or a thin adapter object is constructed inline in the page. Since `BrandHero` is a client component, prefer updating its prop type to accept the looser shape rather than keeping the old type.

---

## 5. Cleanup — `app/lib/data/brands.ts`

Delete entirely:
- `BRAND_PAGE_DATA` record
- `BRAND_SLUGS` constant
- `buildGenericRentalShowcase` function
- `buildGenericExperience` function
- `GENERIC_HIGHLIGHTS` constant
- Types: `BrandPageData`, `BrandCarCard`, `BrandAbout`, `BrandHighlight`, `BrandExperience`, `RentalShowcaseModel`

If the file becomes empty after removals, delete the file. Update all imports in `brand-hero.tsx`, `brand-highlights.tsx`, `brand-experience.tsx`, `rental-showcase.tsx`, and `page.tsx` to remove references to the deleted exports.

---

## 6. Component Prop Type Updates

- **`BrandHero`**: replace `brand: BrandPageData` prop with a new local type accepting `name`, `logoSrc`, `heroTagline`, `heroDescription`, `heroImage: { url, alt }`
- **`BrandHighlights`**: loosen `highlights` from `[BrandHighlight, BrandHighlight, BrandHighlight]` (3-tuple) to `{ title: string; body: string }[]`; remove import of `BrandHighlight` from data/brands
- **`BrandExperienceSection`**: replace `experience: BrandExperience` with a local type `{ heading: string; description: string; image: { url: string; alt: string } }`; remove import of `BrandExperience` from data/brands. Note: the component already uses `experience.image.url` / `experience.image.alt` — the mapper must produce this nested shape, not flat `imageUrl`/`imageAlt`
- **`RentalShowcase`**: loosen `models` from `[RentalShowcaseModel, RentalShowcaseModel, RentalShowcaseModel]` (3-tuple) to `{ name: string; description: string }[]`; remove import of `RentalShowcaseModel` from data/brands

### Correction to `BrandDetail` normalized type

`BrandDetail.experience` and `BrandDetail.hero` must use nested `image: { url, alt }` to match the existing component shape:

```ts
experience: {
  heading: string;
  description: string;
  image: { url: string; alt: string };  // NOT flat imageUrl/imageAlt
};
hero: {
  tagline: string;
  description: string;
  image: { url: string; alt: string };  // NOT flat imageUrl/imageAlt
};
```

---

## Error Handling

- `getBrandBySlug` throws `ApiError` → page catches and calls `notFound()`
- No silent fallbacks — if the API is down, the page returns 404
