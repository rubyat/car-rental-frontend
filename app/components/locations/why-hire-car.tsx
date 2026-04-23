"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

type Reason = {
  title: string;
  body: string;
};

const REASONS: Reason[] = [
  {
    title: "More bang for your buck",
    body: "Find deals on all kinds of drives in Atlanta and across the Southeast — from the every day to the extraordinary. A better, more convenient experience versus rental car companies. Find the perfect vehicle for your budget.",
  },
  {
    title: "Free cancellation",
    body: "Cancel for a full refund up to 24 hours before your Atlanta trip starts. Because life happens and it helps to be flexible when it does.",
  },
  {
    title: "Convenient delivery options, wherever you are in Atlanta",
    body: "Get your car delivered right to you or wherever you're going. Many hosts offer delivery to custom locations or popular points of interest in Atlanta, like airports, train stations, and hotels.",
  },
];

function Squiggle() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 12"
      width="80"
      height="12"
      className="mx-auto mt-4"
    >
      <path
        d="M2 6 Q 12 0, 22 6 T 42 6 T 62 6 T 78 6"
        fill="none"
        stroke="#f5c542"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function WhyHireCar() {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  return (
    <section aria-labelledby="why-hire-car-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div variants={variant} className="text-center">
          <h2
            id="why-hire-car-heading"
            className="text-[28px] sm:text-[34px] lg:text-[44px] font-bold tracking-tight text-foreground leading-tight"
          >
            Why hire a car with Premier Auto?
          </h2>
          <Squiggle />
        </motion.div>

        <motion.div
          variants={variant}
          className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12"
        >
          {REASONS.map((reason) => (
            <div key={reason.title} className="flex flex-col">
              <h3 className="text-[15px] font-semibold text-foreground leading-snug">
                {reason.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-foreground/60">
                {reason.body}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div variants={variant} className="mt-12 sm:mt-14 flex justify-center">
          <motion.button
            type="button"
            variants={prefersReducedMotion ? undefined : pressable}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : "tap"}
            className="inline-flex items-center gap-2 rounded-full bg-[#f5c542] px-6 py-3 text-[13px] font-semibold text-foreground transition-colors hover:bg-[#e7b72b] cursor-pointer"
          >
            Search cars in Atlanta, GA
            <ArrowRight size={14} strokeWidth={2.2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
