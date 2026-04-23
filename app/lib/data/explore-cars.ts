/**
 * "Explore luxury cars" category grid — four archetypes shown twice (4×2) per layout reference.
 */

export type ExploreLuxuryCategory = {
  id: string;
  label: string;
  image: string;
};

export const EXPLORE_LUXURY_COPY = {
  eyebrow: "Popular rental deals",
  title: "Explore exotic, luxury cars in the USA",
  ctaLabel: "Show all vehicles",
} as const;

/** One row of four categories; duplicated in the UI for an 8-card grid. */
export const EXPLORE_LUXURY_CATEGORIES: ExploreLuxuryCategory[] = [
  {
    id: "exotic",
    label: "Exotic car",
    image: "/explore-car/exotic.png",
  },
  {
    id: "luxury",
    label: "Luxury car",
    image: "/explore-car/audi.png",
  },
  {
    id: "sports",
    label: "Sports car",
    image: "/explore-car/sports.png",
  },
  {
    id: "wedding",
    label: "Wedding car",
    image: "/explore-car/weeding.png",
  },
];

/** 4×2 grid: same four categories repeated. */
export const EXPLORE_LUXURY_GRID: ExploreLuxuryCategory[] = [
  ...EXPLORE_LUXURY_CATEGORIES,
  ...EXPLORE_LUXURY_CATEGORIES,
];
