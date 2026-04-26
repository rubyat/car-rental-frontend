import { storageImageUrl } from "../image-url";
import type { BrandDto, BrandListItem } from "./types";

/** Fix occasional double slashes in path (e.g. host//storage/…) */
function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    u.pathname = u.pathname.replace(/\/+/g, "/");
    return u.toString();
  } catch {
    return url;
  }
}

export function mapBrandToListItem(dto: BrandDto): BrandListItem {
  const raw =
    dto.logo_url?.trim() ||
    (dto.logo ? storageImageUrl(dto.logo) : "");
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
    logoSrc: raw ? normalizeUrl(raw) : "",
  };
}
