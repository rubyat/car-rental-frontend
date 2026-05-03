"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import type { RentalShowcaseModel } from "@/app/lib/data/brands";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type RentalShowcaseProps = {
  name: string;
  models: [RentalShowcaseModel, RentalShowcaseModel, RentalShowcaseModel];
};

export function RentalShowcase({ name, models }: RentalShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-labelledby="rental-showcase-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.1 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        {/* Heading + decorative underline */}
        <motion.div
          variants={reduced ? INSTANT : fadeUpIn}
          className="text-center"
        >
          <h2
            id="rental-showcase-heading"
            className="text-[28px] sm:text-[36px] lg:text-[48px] font-bold tracking-tight text-foreground leading-tight"
          >
            Top {name} rental models
          </h2>
          <div
            aria-hidden
            className="mx-auto mt-4 h-[3px] w-14 rounded-full bg-primary"
          />
        </motion.div>

        {/* Model columns */}
        <motion.div
          variants={staggerContainer({
            staggerChildren: reduced ? 0 : 0.12,
            delayChildren: reduced ? 0 : 0.08,
          })}
          className="mt-12 sm:mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 lg:gap-12"
        >
          {models.map((model) => (
            <motion.div
              key={model.name}
              variants={reduced ? INSTANT : fadeUpIn}
              className="flex flex-col gap-3"
            >
              <h3 className="text-[16px] sm:text-[17px] font-bold tracking-tight text-foreground">
                {model.name}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] leading-[1.85] text-foreground/65">
                {model.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={reduced ? INSTANT : fadeUpIn}
          className="mt-12 sm:mt-14 flex justify-center"
        >
          <motion.button
            type="button"
            variants={reduced ? undefined : pressable}
            initial="rest"
            whileHover={reduced ? undefined : "hover"}
            whileTap={reduced ? undefined : "tap"}
            className="rounded-full bg-primary px-8 py-3.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-85 cursor-pointer"
          >
            Rent a {name}
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
