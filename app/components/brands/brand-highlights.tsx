"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import type { BrandHighlight } from "@/app/lib/data/brands";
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

type BrandHighlightsProps = {
  name: string;
  highlights: [BrandHighlight, BrandHighlight, BrandHighlight];
};

export function BrandHighlights({ name, highlights }: BrandHighlightsProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-label={`${name} highlights`} className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.1 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pb-16 sm:pb-20 lg:pb-24"
      >
        {/* Three highlight columns */}
        <motion.div
          variants={staggerContainer({
            staggerChildren: reduced ? 0 : 0.12,
            delayChildren: reduced ? 0 : 0.05,
          })}
          className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 lg:gap-12"
        >
          {highlights.map((h) => (
            <motion.div
              key={h.title}
              variants={reduced ? INSTANT : fadeUpIn}
              className="flex flex-col gap-3"
            >
              <h3 className="text-[17px] sm:text-[18px] font-bold tracking-tight text-foreground">
                {h.title}
              </h3>
              <p className="text-[14px] sm:text-[14.5px] leading-[1.8] text-foreground/65">
                {h.body}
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
