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

import type {
  PickupServiceFeature,
  PickupServiceSlide,
} from "@/app/lib/data/pickup-service";
import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";

import { PickupDesktopCarousel } from "./desktop-carousel";
import { PickupMobileCarousel } from "./mobile-carousel";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type PickupServiceProps = {
  slides: PickupServiceSlide[];
  features: PickupServiceFeature[];
};

export default function PickupService({ slides, features }: PickupServiceProps) {
  const prefersReducedMotion = useReducedMotion();
  const pickVariant = (v: Variants): Variants =>
    prefersReducedMotion ? INSTANT : v;
  const [activeIndex, setActiveIndex] = useState(0);

  const slide = slides[activeIndex];

  return (
    <section aria-label="Pickup Service" className="bg-tertiary">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.12,
        })}
        className="mx-auto w-full py-16 sm:py-20 lg:py-24"
      >
        <PickupDesktopCarousel
          slides={slides}
          features={features}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          slide={slide}
          prefersReducedMotion={prefersReducedMotion}
          variants={pickVariant(fadeUpIn)}
        />

        <PickupMobileCarousel
          slides={slides}
          features={features}
          slide={slide}
          onActiveIndexChange={setActiveIndex}
          prefersReducedMotion={prefersReducedMotion}
          variants={pickVariant(fadeUpIn)}
        />
      </motion.div>
    </section>
  );
}
