"use client";

import { useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

import {
  PICKUP_SERVICE_SECTION,
  PICKUP_SERVICE_SLIDES,
} from "@/app/lib/data/pickup-service";
import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";

import { PickupDesktopCarousel } from "./desktop-carousel";
import { PickupMobileCarousel } from "./mobile-carousel";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

export default function PickupService() {
  const prefersReducedMotion = useReducedMotion();
  const pickVariant = (v: Variants): Variants =>
    prefersReducedMotion ? INSTANT : v;
  const [activeIndex, setActiveIndex] = useState(0);

  const slide = PICKUP_SERVICE_SLIDES[activeIndex];

  return (
    <section
      aria-labelledby={PICKUP_SERVICE_SECTION.headingId}
      className="bg-tertiary"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.12,
        })}
        className="mx-auto w-full py-16 sm:py-20 lg:py-24"
      >
        <h2 id={PICKUP_SERVICE_SECTION.headingId} className="sr-only">
          {PICKUP_SERVICE_SECTION.srOnlyTitle}
        </h2>

        <PickupDesktopCarousel
          slides={PICKUP_SERVICE_SLIDES}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          slide={slide}
          prefersReducedMotion={prefersReducedMotion}
          variants={pickVariant(fadeUpIn)}
        />

        <PickupMobileCarousel
          slides={PICKUP_SERVICE_SLIDES}
          slide={slide}
          onActiveIndexChange={setActiveIndex}
          prefersReducedMotion={prefersReducedMotion}
          variants={pickVariant(fadeUpIn)}
        />
      </motion.div>
    </section>
  );
}
