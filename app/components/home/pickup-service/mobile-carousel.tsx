"use client";

import Image from "next/image";
import { Plane } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import {
  PICKUP_SERVICE_CAROUSEL,
  type PickupServiceFeature,
  type PickupServiceSlide,
} from "@/app/lib/data/pickup-service";
import { pickupFadeTransitionMs } from "@/app/lib/pickup-service/carousel";

import { PickupFeatureList } from "./feature-list";

type PickupMobileCarouselProps = {
  slides: PickupServiceSlide[];
  features: PickupServiceFeature[];
  slide: PickupServiceSlide;
  onActiveIndexChange: (index: number) => void;
  prefersReducedMotion: boolean | null;
  variants: Variants;
};

export function PickupMobileCarousel({
  slides,
  features,
  slide,
  onActiveIndexChange,
  prefersReducedMotion,
  variants,
}: PickupMobileCarouselProps) {
  const transitionMs = pickupFadeTransitionMs(prefersReducedMotion);

  return (
    <motion.div variants={variants} className="lg:hidden">
      <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-foreground/5 aspect-16/12 sm:aspect-video mx-5 sm:mx-8">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={transitionMs}
          autoplay={
            prefersReducedMotion
              ? false
              : {
                  delay: PICKUP_SERVICE_CAROUSEL.autoplayDelayMs,
                  disableOnInteraction: false,
                }
          }
          loop
          onSlideChange={(sw) => onActiveIndexChange(sw.realIndex)}
          pagination={{
            el: ".pickup-pagination-mobile",
            clickable: true,
            bulletClass: "pickup-bullet",
            bulletActiveClass: "pickup-bullet-active",
            renderBullet: (_, className) =>
              `<button class="${className}" aria-label="Go to slide"></button>`,
          }}
          className="pickup-swiper h-full w-full"
        >
          {slides.map((s) => (
            <SwiperSlide key={`m-${s.id}`}>
              <div className="relative h-full w-full">
                <Image
                  src={s.image.url}
                  alt={s.image.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  unoptimized
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-r from-black/65 via-black/30 to-transparent"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/55 to-transparent"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col p-6 sm:p-10 text-white">
          <div className="flex items-start">
            <span
              aria-hidden
              className="grid place-items-center w-10 h-10 rounded-full bg-secondary text-white ring-1 ring-white/10"
            >
              <Plane size={14} strokeWidth={1.8} className="-rotate-12" />
            </span>
          </div>

          <div className="mt-auto max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={`m-${slide.title}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: PICKUP_SERVICE_CAROUSEL.captionMotion.duration,
                  ease: [...PICKUP_SERVICE_CAROUSEL.captionMotion.ease],
                }}
              >
                <p className="text-[12px] font-medium tracking-[0.18em] text-white/85">
                  {slide.date}
                </p>
                <h3 className="mt-2 text-[28px] sm:text-[36px] font-bold uppercase tracking-tight leading-[1.05]">
                  {slide.title}
                </h3>
                <p className="mt-3 text-[13px] sm:text-[14px] text-white/75 leading-[1.7]">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pickup-pagination-mobile pointer-events-auto mt-5 flex items-center gap-2" />
          </div>
        </div>
      </div>

      <motion.aside
        variants={variants}
        className="mt-6 mx-5 sm:mx-8 rounded-2xl bg-white text-foreground shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)] ring-1 ring-foreground/5 p-6 sm:p-7"
      >
        <PickupFeatureList features={features} />
      </motion.aside>
    </motion.div>
  );
}
