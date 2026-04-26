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
