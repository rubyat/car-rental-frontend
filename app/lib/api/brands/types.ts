/** Raw item from `GET /frontend/brands` */
export type BrandDto = {
  id: number;
  name: string;
  slug: string;
  logo: string;
  logo_url: string;
  /** API may send `1` / `0` in some cases */
  is_active?: boolean | number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type PaginatedLinks = {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
};

export type PaginatedMeta = {
  current_page: number;
  from: number | null;
  last_page: number;
  path: string;
  per_page: number;
  to: number | null;
  total: number;
  links: Array<{ url: string | null; label: string; active: boolean }>;
};

export type BrandsListPayload = {
  data: BrandDto[];
  links: PaginatedLinks;
  meta: PaginatedMeta;
};

export type BrandsApiResponse = {
  success: boolean;
  message: string;
  data: BrandsListPayload;
};

/** Normalized item for UI */
export type BrandListItem = {
  id: number;
  name: string;
  slug: string;
  /** Absolute URL safe for `next/image` */
  logoSrc: string;
};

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

/** Brand car card (used in brand/body type pages) */
export type BrandCarCard = {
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
