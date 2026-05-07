import type { PaginatedLinks, PaginatedMeta } from "../brands/types";

/** Raw item from `GET /frontend/body-types` */
export type BodyTypeDto = {
  id: number;
  name: string;
  slug: string;
  icon: string;
  icon_url: string;
  is_active?: boolean | number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type BodyTypesListPayload = {
  data: BodyTypeDto[];
  links: PaginatedLinks;
  meta: PaginatedMeta;
};

export type BodyTypesApiResponse = {
  success: boolean;
  message: string;
  data: BodyTypesListPayload;
};

/** Normalized item for UI */
export type BodyTypeListItem = {
  id: number;
  name: string;
  slug: string;
  /** Absolute URL safe for `next/image` */
  iconSrc: string;
};

// ── Body Type Detail ─────────────────────────────────────────────────────────

export type BodyTypeDetailHeroDto = {
  tagline: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
};

export type BodyTypeDetailAboutDto = {
  tagline: string;
  description: string;
  description2: string;
};

export type BodyTypeDetailStatsDto = {
  price: string;
  model_available: string;
  total_seat: string;
  support: string;
};

export type BodyTypeDetailHighlightDto = {
  title: string;
  body: string;
};

export type BodyTypeDetailExperienceDto = {
  heading: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
};

export type BodyTypeDetailShowcaseItemDto = {
  name: string;
  description: string;
};

export type BodyTypeDetailDto = {
  id: number;
  name: string;
  slug: string;
  icon: string;
  icon_url: string;
  is_active: boolean;
  sort_order: number;
  hero: BodyTypeDetailHeroDto;
  about: BodyTypeDetailAboutDto;
  stats: BodyTypeDetailStatsDto;
  highlights: BodyTypeDetailHighlightDto[];
  experience: BodyTypeDetailExperienceDto;
  rental_showcase: BodyTypeDetailShowcaseItemDto[];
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

export type BodyTypeDetailApiResponse = {
  success: boolean;
  message: string;
  data: BodyTypeDetailDto;
};

/** Normalized body type detail shape for UI consumption */
export type BodyTypeDetail = {
  id: number;
  name: string;
  slug: string;
  iconSrc: string;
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
