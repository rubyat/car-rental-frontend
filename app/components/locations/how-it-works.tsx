"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

type Step = {
  number: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  {
    number: "1",
    title: "Find your car",
    body: "Enter a date and location in Atlanta (or beyond) and browse thousands of cars listed by local hosts.",
  },
  {
    number: "2",
    title: "Book with Premier",
    body: "Book on the app or online, choose a protection plan, and say hi to your host. Cancel free up to 24 hours before your trip, and get discounts on longer bookings.",
  },
  {
    number: "3",
    title: "Hit the roads of ATL",
    body: "Have the car delivered or pick it up from your host. Check in with the app, grab the keys, and hit the streets of Atlanta.",
  },
];

function Squiggle() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 12"
      width="80"
      height="12"
      className="mx-auto mt-4 text-primary/90"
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

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  return (
    <section aria-labelledby="how-it-works-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-6xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div variants={variant} className="text-center max-w-2xl mx-auto">
          <h2
            id="how-it-works-heading"
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-tight text-foreground leading-tight"
          >
            Car rental Atlanta: How it works
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/55 leading-relaxed">
            Ready to explore the landmarks and hidden treasures of Atlanta? Renting with a local host gives you complete control over your journey — from compact EVs to Jeep Wranglers, we&apos;ve got the keys to your perfect ride.
          </p>
          <Squiggle />
        </motion.div>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
          {STEPS.map((step) => (
            <motion.div key={step.number} variants={variant} className="flex flex-col">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full  text-[13px] font-semibold text-primary/90 bg-[#f5c542]"
              >
                {step.number}
              </span>
              <h3 className="mt-5 text-[16px] font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/60">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={variant} className="mt-12 sm:mt-14 flex justify-center">
          <motion.button
            type="button"
            variants={prefersReducedMotion ? undefined : pressable}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : "tap"}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#1c1c1c] cursor-pointer"
          >
            Search cars in Atlanta, GA
            <ArrowRight size={14} strokeWidth={2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
