"use client";

import { useRef } from "react";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";
import { Plane } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import {
  PICKUP_SERVICE_CAROUSEL,
  type PickupServiceFeature,
  type PickupServiceSlide,
} from "@/app/lib/data/pickup-service";
import {
  attachPickupMainSwiperSync,
  pickupFadeTransitionMs,
  pickupPeekRealIndex,
} from "@/app/lib/pickup-service/carousel";

import { PickupFeatureList } from "./feature-list";

type PickupDesktopCarouselProps = {
  slides: PickupServiceSlide[];
  features: PickupServiceFeature[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  slide: PickupServiceSlide;
  prefersReducedMotion: boolean | null;
  variants: Variants;
};

export function PickupDesktopCarousel({
  slides,
  features,
  activeIndex,
  onActiveIndexChange,
  slide,
  prefersReducedMotion,
  variants,
}: PickupDesktopCarouselProps) {
  const peekSwiperRef = useRef<SwiperType | null>(null);
  const transitionMs = pickupFadeTransitionMs(prefersReducedMotion);
  const slideCount = slides.length;

  const syncPeekToMain = (mainRealIndex: number) => {
    peekSwiperRef.current?.slideToLoop(
      pickupPeekRealIndex(mainRealIndex, slideCount),
      transitionMs,
    );
  };

  return (
    <motion.div variants={variants} className="hidden lg:block relative">
      <div className="grid grid-cols-[1fr_280px] xl:grid-cols-[1fr_420px] gap-3 px-3">
        <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-foreground/5 aspect-16/9">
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
                    pauseOnMouseEnter: true,
                  }
            }
            loop
            allowTouchMove={false}
            onSwiper={(sw) => {
              attachPickupMainSwiperSync(sw, (idx) => {
                onActiveIndexChange(idx);
                syncPeekToMain(idx);
              });
            }}
            pagination={{
              el: ".pickup-pagination",
              clickable: true,
              bulletClass: "pickup-bullet",
              bulletActiveClass: "pickup-bullet-active",
              renderBullet: (_, className) =>
                `<button class="${className}" aria-label="Go to slide"></button>`,
            }}
            className="pickup-swiper h-full w-full"
          >
            {slides.map((s, idx) => (
              <SwiperSlide key={s.id}>
                <div className="relative h-full w-full">
                  <Image
                    src={s.image.url}
                    alt={s.image.alt}
                    fill
                    priority={idx === 0}
                    sizes="(min-width: 1024px) 1200px, 100vw"
                    className="object-cover"
                    unoptimized
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-r from-black/70 via-black/35 to-black/10"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col p-10 xl:p-14 text-white">
            <div className="flex items-start">
              <span
                aria-hidden
                className="grid place-items-center w-11 h-11 rounded-full bg-secondary text-white ring-1 ring-white/10 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.55)]"
              >
                <Plane size={16} strokeWidth={1.8} className="-rotate-12" />
              </span>
            </div>

            <div className="mt-auto max-w-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                  }
                  transition={{
                    duration: PICKUP_SERVICE_CAROUSEL.captionMotion.duration,
                    ease: [...PICKUP_SERVICE_CAROUSEL.captionMotion.ease],
                  }}
                >
                  <p className="text-[12px] font-medium tracking-[0.18em] text-white/85">
                    {slide.date}
                  </p>
                  <h3 className="mt-3 text-[40px] xl:text-[48px] font-bold uppercase tracking-tight leading-[1.05]">
                    {slide.title}
                  </h3>
                  <p className="mt-4 text-[14px] text-white/75 leading-[1.7] max-w-sm">
                    {slide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pickup-pagination pointer-events-auto mt-6 flex items-center gap-2" />
            </div>
          </div>
        </div>

        <div className="relative h-full min-h-0 overflow-hidden rounded-3xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-foreground/5">
          <Swiper
            modules={[EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={transitionMs}
            loop
            allowTouchMove={false}
            onSwiper={(sw) => {
              peekSwiperRef.current = sw;
              sw.slideToLoop(pickupPeekRealIndex(activeIndex, slideCount), 0);
            }}
            className="pickup-swiper h-full w-full"
          >
            {slides.map((s) => (
              <SwiperSlide key={`peek-${s.id}`}>
                <div className="relative h-full w-full min-h-0">
                  <Image
                    src={s.image.url}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 320px, 280px"
                    className="object-cover"
                    unoptimized
                    aria-hidden
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <motion.aside
        variants={variants}
        aria-label="Pickup service highlights"
        className="absolute right-50 xl:right-61.25 top-1/2 -translate-y-1/2 w-85 xl:w-90 rounded-2xl bg-white text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] ring-1 ring-foreground/5 p-7 xl:p-8 z-10"
      >
        <PickupFeatureList features={features} />
      </motion.aside>
    </motion.div>
  );
}
