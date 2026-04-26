import { storageImageUrl } from "../image-url";
import type { BodyTypeDto, BodyTypeListItem } from "./types";

function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    u.pathname = u.pathname.replace(/\/+/g, "/");
    return u.toString();
  } catch {
    return url;
  }
}

export function mapBodyTypeToListItem(dto: BodyTypeDto): BodyTypeListItem {
  const raw =
    dto.icon_url?.trim() ||
    (dto.icon ? storageImageUrl(dto.icon) : "");
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
    iconSrc: raw ? normalizeUrl(raw) : "",
  };
}
