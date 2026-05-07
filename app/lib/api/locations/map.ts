import type {
  LocationDto,
  LocationListItem,
  LocationDetailDto,
  LocationDetail,
  LocationHowItWorksStepDto,
} from "./types";

export function mapLocationToListItem(dto: LocationDto): LocationListItem {
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
  };
}

function isActiveStep(s: LocationHowItWorksStepDto): boolean {
  return s.is_active !== false && s.is_active !== "0";
}

export function mapLocationDetailToUi(dto: LocationDetailDto): LocationDetail {
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
    hero: {
      eyebrow: dto.hero.eyebrow,
      headline: { line1: dto.hero.headline_line1, line2: dto.hero.headline_line2 },
      subheading: dto.hero.subheading,
      breadcrumb: dto.hero.breadcrumb.map((b) => ({ label: b.label, href: b.href || undefined })),
      stats: dto.hero.stats.map((s) => ({ icon: s.icon, label: s.label })),
      quickPicks: dto.hero.quick_picks,
      pins: dto.hero.pins.map((p) => ({
        x: p.x,
        y: p.y,
        label: p.label,
        active: p.active === true || p.active === "1",
      })),
    },
    about: {
      label: dto.about.label,
      headingPrefix: dto.about.heading_prefix,
      headingHighlight: dto.about.heading_highlight,
      imageUrl: dto.about.image_url,
      imageAlt: dto.about.image_alt,
      paragraphs: dto.about.paragraphs,
    },
    howItWorks: {
      heading: dto.how_it_works.heading,
      subtitle: dto.how_it_works.subtitle,
      buttonText: dto.how_it_works.button_text,
      steps: dto.how_it_works.steps
        .filter(isActiveStep)
        .sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
        .map((s, i) => ({ number: String(i + 1), title: s.title, description: s.description })),
    },
    things: {
      label: dto.things.label,
      heading: dto.things.heading,
      description: dto.things.description,
      imageUrl: dto.things.image_url,
      imageAlt: dto.things.image_alt,
      buttonText: dto.things.button_text,
      places: dto.things.places.map((p) => ({ title: p.title, body: p.body })),
    },
    airport: {
      imageUrl: dto.airport.image_url,
      imageAlt: dto.airport.image_alt,
      label: dto.airport.label,
      heading: dto.airport.heading,
      description: dto.airport.description,
      features: dto.airport.features.map((f) => ({ title: f.title, body: f.body })),
      airports: dto.airport.airports,
    },
    browse: {
      heading: dto.browse.heading,
      cities: dto.browse.cities.map((c) => ({
        name: c.name,
        icon: c.icon,
        highlighted: c.highlighted === true || c.highlighted === "1",
      })),
    },
    why: {
      heading: dto.why.heading,
      buttonText: dto.why.button_text,
      reasons: dto.why.reasons.map((r) => ({ title: r.title, body: r.body })),
    },
  };
}
