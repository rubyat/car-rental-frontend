import type { Swiper as SwiperType } from "swiper";

import { PICKUP_SERVICE_CAROUSEL } from "@/app/lib/data/pickup-service";

/** Fade duration passed to Swiper `speed` (0 when reduced motion is preferred). */
export function pickupFadeTransitionMs(
  prefersReducedMotion: boolean | null,
): number {
  return prefersReducedMotion ? 0 : PICKUP_SERVICE_CAROUSEL.fadeMs;
}

/**
 * Peek column shows the slide after the main hero (wraps); indexes are Swiper `realIndex` values.
 */
export function pickupPeekRealIndex(
  mainRealIndex: number,
  slideCount: number,
): number {
  return (mainRealIndex + 1) % slideCount;
}

export function attachPickupMainSwiperSync(
  sw: SwiperType,
  onIndex: (realIndex: number) => void,
): void {
  const apply = () => onIndex(sw.realIndex);
  sw.on("realIndexChange", apply);
  apply();
}
