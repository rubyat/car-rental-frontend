# Brand Page Design

**Date:** 2026-04-30
**Status:** Approved

## Overview

Add a dedicated brand page at `/brands/[slug]` that renders a full hero (logo, imagery, tagline, description) followed by a filtered car listing for that brand. Static mock data is used for the initial build; API integration is deferred.

## Routing

- Route: `app/brands/[slug]/page.tsx`
- Next.js App Router dynamic segment, server component
- `params.slug` identifies the brand
- If no mock data matches the slug, call `notFound()` from `next/navigation` to render the 404 page

## File Structure

```
app/
├── brands/
│   └── [slug]/
│       └── page.tsx                  ← async server component, data lookup + layout
└── components/
    └── brands/
        ├── brand-hero.tsx            ← full hero: imagery, tagline, description, logo
        └── brand-car-listing.tsx     ← filtered car grid (static mock for now)
```

## Data Layer

- Static mock file: `app/lib/data/brands.ts`
- Exact shape TBD — user will provide section-by-section content requirements
- The page looks up brand data by slug from the mock record map
- When API is ready, `getBrandBySlug(slug)` and `getBrandCars(slug)` calls replace the mock lookup in `page.tsx` with no changes to child components

## Existing Code Change

In `app/components/home/RentByBrand.tsx`, update the brand card link:

```tsx
// Before
href={`/?brand=${encodeURIComponent(brand.slug)}`}

// After
href={`/brands/${brand.slug}`}
```

## Deferred

- Exact data shape for `brands.ts` — pending user's section-by-section content reference
- API integration (`getBrandBySlug`, `getBrandCars`)
- Section content and layout details — user will provide these incrementally
