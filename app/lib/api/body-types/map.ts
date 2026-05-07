import { storageImageUrl } from "../image-url";
import type { BodyTypeDto, BodyTypeListItem, BodyTypeDetailDto, BodyTypeDetail } from "./types";

function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    u.pathname = u.pathname.replace(/\/+/g, "/");
    return u.toString();
  } catch {
    return url;
  }
}

function resolveImageUrl(imageUrl: string | undefined, imagePath: string | undefined): string {
  const raw = imageUrl?.trim() || (imagePath ? storageImageUrl(imagePath) : "");
  return raw ? normalizeUrl(raw) : "";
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

export function mapBodyTypeDetailToUi(dto: BodyTypeDetailDto): BodyTypeDetail {
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
    iconSrc: resolveImageUrl(dto.icon_url, dto.icon),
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
