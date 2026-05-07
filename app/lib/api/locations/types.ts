import type { PaginatedLinks, PaginatedMeta } from "../brands/types";

/** Raw item from `GET /frontend/locations` */
export type LocationDto = {
  id: number;
  name: string;
  slug: string;
  status: boolean;
  sort_order: number;
};

export type LocationsListPayload = {
  data: LocationDto[];
  links: PaginatedLinks;
  meta: PaginatedMeta;
};

export type LocationsApiResponse = {
  success: boolean;
  message: string;
  data: LocationsListPayload;
};

/** Normalized item for UI */
export type LocationListItem = {
  id: number;
  name: string;
  slug: string;
};

// ── Location Detail DTOs ──────────────────────────────────────────────────────

export type LocationHeroPinDto = {
  x: string;
  y: string;
  label: string;
  active: boolean | string;
};

export type LocationHeroStatDto = {
  icon: string;
  label: string;
};

export type LocationHeroBreadcrumbDto = {
  label: string;
  href?: string;
};

export type LocationHeroDto = {
  eyebrow: string;
  headline_line1: string;
  headline_line2: string;
  subheading: string;
  breadcrumb: LocationHeroBreadcrumbDto[];
  stats: LocationHeroStatDto[];
  quick_picks: string[];
  pins: LocationHeroPinDto[];
};

export type LocationAboutDto = {
  label: string;
  heading_prefix: string;
  heading_highlight: string;
  image: string;
  image_url: string;
  image_alt: string;
  paragraphs: string[];
};

export type LocationHowItWorksStepDto = {
  title: string;
  description: string;
  is_active: boolean | string;
  sort_order: number | string;
};

export type LocationHowItWorksDto = {
  heading: string;
  subtitle: string;
  button_text: string;
  steps: LocationHowItWorksStepDto[];
};

export type LocationThingsPlaceDto = {
  title: string;
  body: string;
};

export type LocationThingsDto = {
  label: string;
  heading: string;
  description: string;
  image: string;
  image_url: string;
  image_alt: string;
  button_text: string;
  places: LocationThingsPlaceDto[];
};

export type LocationAirportFeatureDto = {
  title: string;
  body: string;
};

export type LocationAirportDto = {
  image: string;
  image_url: string;
  image_alt: string;
  label: string;
  heading: string;
  description: string;
  features: LocationAirportFeatureDto[];
  airports: string[];
};

export type LocationBrowseCityDto = {
  name: string;
  icon: string;
  highlighted: boolean | string;
};

export type LocationBrowseDto = {
  heading: string;
  cities: LocationBrowseCityDto[];
};

export type LocationWhyReasonDto = {
  title: string;
  body: string;
};

export type LocationWhyDto = {
  heading: string;
  button_text: string;
  reasons: LocationWhyReasonDto[];
};

export type LocationDetailDto = {
  id: number;
  name: string;
  slug: string;
  status: boolean;
  sort_order: number;
  hero: LocationHeroDto;
  about: LocationAboutDto;
  how_it_works: LocationHowItWorksDto;
  things: LocationThingsDto;
  airport: LocationAirportDto;
  browse: LocationBrowseDto;
  why: LocationWhyDto;
};

export type LocationDetailApiResponse = {
  success: boolean;
  message: string;
  data: LocationDetailDto;
};

// ── Normalized UI types ───────────────────────────────────────────────────────

export type LocationHeroContent = {
  eyebrow: string;
  headline: { line1: string; line2: string };
  subheading: string;
  breadcrumb: { label: string; href?: string }[];
  stats: { icon: string; label: string }[];
  quickPicks: string[];
  pins: { x: string; y: string; label: string; active?: boolean }[];
};

export type LocationAbout = {
  label: string;
  headingPrefix: string;
  headingHighlight: string;
  imageUrl: string;
  imageAlt: string;
  paragraphs: string[];
};

export type LocationHowItWorksStep = {
  number: string;
  title: string;
  description: string;
};

export type LocationHowItWorks = {
  heading: string;
  subtitle: string;
  buttonText: string;
  steps: LocationHowItWorksStep[];
};

export type LocationThings = {
  label: string;
  heading: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  buttonText: string;
  places: { title: string; body: string }[];
};

export type LocationAirport = {
  imageUrl: string;
  imageAlt: string;
  label: string;
  heading: string;
  description: string;
  features: { title: string; body: string }[];
  airports: string[];
};

export type LocationBrowse = {
  heading: string;
  cities: { name: string; icon: string; highlighted: boolean }[];
};

export type LocationWhy = {
  heading: string;
  buttonText: string;
  reasons: { title: string; body: string }[];
};

export type LocationDetail = {
  id: number;
  name: string;
  slug: string;
  hero: LocationHeroContent;
  about: LocationAbout;
  howItWorks: LocationHowItWorks;
  things: LocationThings;
  airport: LocationAirport;
  browse: LocationBrowse;
  why: LocationWhy;
};
