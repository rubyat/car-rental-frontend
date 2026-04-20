import type { BreadcrumbItem } from "./hero-breadcrumb";
import type { TrustStat } from "./hero-trust-strip";
import type { LocationPinProps } from "./skyline/location-pin";

export type LocationHeroContent = {
  breadcrumb: BreadcrumbItem[];
  eyebrow: string;
  headline: { line1: string; line2: string };
  subheading: string;
  stats: TrustStat[];
  quickPicks: string[];
  pins: Array<Omit<LocationPinProps, "pulseDelay">>;
};

export const BRISBANE_CONTENT: LocationHeroContent = {
  breadcrumb: [
    { label: "Car rental", href: "/" },
    { label: "Australia", href: "/locations" },
    { label: "Brisbane, QLD" },
  ],
  eyebrow: "LOCATION · AUSTRALIA",
  headline: {
    line1: "Car hire in",
    line2: "Brisbane, QLD",
  },
  subheading:
    "Discover our curated fleet across Brisbane — airport pickups, city-center drop-offs, and weekend escapes down the Gold Coast.",
  stats: [
    { label: "320+ vehicles available", icon: "car" },
    { label: "12 pickup points", icon: "pin" },
    { label: "24/7 support", icon: "clock" },
  ],
  quickPicks: ["Brisbane Airport", "South Bank", "Gold Coast"],
  pins: [
    { x: "28%", y: "32%", label: "CBD", active: true },
    { x: "58%", y: "48%", label: "South Bank" },
    { x: "78%", y: "38%", label: "Airport" },
  ],
};
