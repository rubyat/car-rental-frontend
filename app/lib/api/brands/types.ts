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
