"use client";

import { useState } from "react";
import Image from "next/image";
import { Plane } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type Slide = {
  date: string;
  title: string;
  description: string;
  image: string;
};

const SLIDES: Slide[] = [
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

const FEATURES = [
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

function FeatureList() {
  return (
    <ul className="space-y-6">
      {FEATURES.map((f) => (
        <li key={f.title}>
          <h3 className="text-[15px] font-bold tracking-tight text-foreground leading-snug">
            {f.title}
          </h3>
          <p className="mt-2 text-[13px] text-foreground/55 leading-[1.55]">
            {f.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function PickupService() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);
  const [active, setActive] = useState(0);

  const slide = SLIDES[active];
  const peekSlide = SLIDES[(active + 1) % SLIDES.length];

  return (
    <section aria-labelledby="pickup-service-heading" className="bg-tertiary">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.12,
        })}
        className="mx-auto w-full py-16 sm:py-20 lg:py-24"
      >
        <h2 id="pickup-service-heading" className="sr-only">
          Pickup Service
        </h2>

        {/* DESKTOP: main image (left) + peek strip (right) + floating card straddling the gap */}
        <motion.div
          variants={pick(fadeUpIn)}
          className="hidden lg:block relative"
        >
          <div className="grid grid-cols-[1fr_220px] xl:grid-cols-[1fr_260px] gap-3 px-3">
            {/* Main slider — fades through wide hero images */}
            <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-foreground/5 aspect-16/7">
              <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={prefersReducedMotion ? 0 : 900}
                autoplay={
                  prefersReducedMotion
                    ? false
                    : {
                        delay: 5000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }
                }
                loop
                allowTouchMove={false}
                onSwiper={(sw) => {
                  sw.on("realIndexChange", () => setActive(sw.realIndex));
                  sw.on("autoplay", () => setActive(sw.realIndex));
                  setActive(sw.realIndex);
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
                {SLIDES.map((s, idx) => (
                  <SwiperSlide key={s.title}>
                    <div className="relative h-full w-full">
                      <Image
                        src={s.image}
                        alt={s.title}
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

              {/* Static text/badge overlay over the main slider */}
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
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Peek strip on the right — separate image, swaps with the active slide */}
            <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-foreground/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={peekSlide.image}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0 }
                  }
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={peekSlide.image}
                    alt=""
                    fill
                    sizes="260px"
                    className="object-cover"
                    unoptimized
                    aria-hidden
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Floating feature card — straddles the gap between main image and peek strip */}
          <motion.aside
            variants={pick(fadeUpIn)}
            aria-label="Pickup service highlights"
            className="absolute right-50 xl:right-61.25 top-1/2 -translate-y-1/2 w-85 xl:w-90 rounded-2xl bg-white text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] ring-1 ring-foreground/5 p-7 xl:p-8 z-10"
          >
            <FeatureList />
          </motion.aside>
        </motion.div>

        {/* MOBILE/TABLET: single slider, feature card stacks below */}
        <motion.div variants={pick(fadeUpIn)} className="lg:hidden">
          <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-foreground/5 aspect-16/12 sm:aspect-video mx-5 sm:mx-8">
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              speed={prefersReducedMotion ? 0 : 900}
              autoplay={
                prefersReducedMotion
                  ? false
                  : { delay: 5000, disableOnInteraction: false }
              }
              loop
              onSlideChange={(sw) => setActive(sw.realIndex)}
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
              {SLIDES.map((s) => (
                <SwiperSlide key={`m-${s.title}`}>
                  <div className="relative h-full w-full">
                    <Image
                      src={s.image}
                      alt={s.title}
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
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -8 }
                    }
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
            variants={pick(fadeUpIn)}
            className="mt-6 mx-5 sm:mx-8 rounded-2xl bg-white text-foreground shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)] ring-1 ring-foreground/5 p-6 sm:p-7"
          >
            <FeatureList />
          </motion.aside>
        </motion.div>
      </motion.div>
    </section>
  );
}
