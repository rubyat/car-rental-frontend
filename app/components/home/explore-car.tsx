"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  EXPLORE_LUXURY_COPY,
  EXPLORE_LUXURY_GRID,
  type ExploreLuxuryCategory,
} from "@/app/lib/data/explore-cars";
import {
  IN_VIEW_ONCE,
  cardHover,
  cardImageHover,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

function CategoryCard({
  item,
  reduced,
}: {
  item: ExploreLuxuryCategory;
  reduced: boolean;
}) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className="group rounded-2xl bg-white text-foreground shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)]  transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(0,0,0,0.18)]"
    >
      <motion.div
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex h-full flex-col items-center p-4 sm:p-5"
      >
        <div className="relative aspect-5/4 w-full overflow-hidden rounded-xl bg-tertiary/80">
          <motion.div
            variants={reduced ? undefined : cardImageHover}
            className="absolute inset-0"
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 45vw"
              className="object-contain object-center p-2"
            />
          </motion.div>
        </div>
        <p className="mt-3 text-center text-[13px] font-medium text-foreground/70 transition-colors group-hover:text-foreground/85">
          {item.label}
        </p>
      </motion.div>
    </motion.article>
  );
}

export default function ExploreCar() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <section
      aria-labelledby="explore-luxury-heading"
      className="relative overflow-hidden bg-white"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
        })}
        className="relative mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div
          variants={pick(fadeUpIn)}
          className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
        ></motion.div>

        <motion.div
          variants={pick(fadeUpIn)}
          className="mx-auto mt-6 max-w-3xl text-center sm:mt-8"
        >
          <h2
            id="explore-luxury-heading"
            className="text-[26px] font-bold tracking-tight text-foreground leading-tight sm:text-[30px] lg:text-[40px]"
          >
            {EXPLORE_LUXURY_COPY.title}
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.06,
            delayChildren: prefersReducedMotion ? 0 : 0.04,
          })}
          className="relative mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-4"
        >
          {EXPLORE_LUXURY_GRID.map((item, index) => (
            <CategoryCard
              key={`${item.id}-${index}`}
              item={item}
              reduced={!!prefersReducedMotion}
            />
          ))}
        </motion.div>

        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-10 sm:mt-12 flex justify-center"
        >
          <motion.button
            type="button"
            variants={prefersReducedMotion ? undefined : pressable}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : "tap"}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#1c1c1c] cursor-pointer"
          >
            Explore All Vehicles
            <ArrowRight size={14} strokeWidth={2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
