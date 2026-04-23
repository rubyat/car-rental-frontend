/**
 * Content and configuration for the home "Pickup service" section.
 */

export type PickupServiceSlide = {
  date: string;
  title: string;
  description: string;
  image: string;
};

export type PickupServiceFeature = {
  title: string;
  description: string;
};

export const PICKUP_SERVICE_SECTION = {
  headingId: "pickup-service-heading",
  srOnlyTitle: "Pickup Service",
} as const;

export const PICKUP_SERVICE_SLIDES: PickupServiceSlide[] = [
  {
    date: "Sep 08, 2024",
    title: "Airport pickup made easy",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=2000&q=80",
  },
  {
    date: "Sep 08, 2024",
    title: "Door-to-door convenience",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80",
  },
  {
    date: "Sep 08, 2024",
    title: "Drive off in minutes",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2000&q=80",
  },
  {
    date: "Sep 08, 2024",
    title: "Wherever the road leads",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=2000&q=80",
  },
];

export const PICKUP_SERVICE_FEATURES: PickupServiceFeature[] = [
  {
    title: "Convenient pickup & return",
    description:
      "Sign up for lifetime access to insider rates across the globe — only for airline staff.",
  },
  {
    title: "No lines, no paperwork",
    description:
      "Sign up for lifetime access to insider rates across the globe — only for airline staff.",
  },
  {
    title: "Free cancellation",
    description:
      "Sign up for lifetime access to insider rates across the globe — only for airline staff.",
  },
];

/** Swiper + motion timings shared by desktop and mobile carousels */
export const PICKUP_SERVICE_CAROUSEL = {
  fadeMs: 900,
  autoplayDelayMs: 5000,
  captionMotion: {
    duration: 0.5,
    ease: [0.22, 1, 0.36, 1] as const,
  },
} as const;
