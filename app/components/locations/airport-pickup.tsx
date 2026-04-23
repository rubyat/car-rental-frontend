"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";

type Feature = {
  title: string;
  body: string;
};

const FEATURES: Feature[] = [
  {
    title: "Convenient pickup & return",
    body: "Rather than heading to the busy terminal curbside, take your time picking up the car at approved parking lots or garages. Check in, load up, and go.",
  },
  {
    title: "No lines, no paperwork",
    body: "Skip the rental car counter at hundreds of popular airports without waiting in line or filling out paperwork. Find and pick up the car with the app.",
  },
  {
    title: "Free cancellation",
    body: "Cancel for a full refund up to 24 hours before your trip starts, unless you opt to receive a non-refundable trip discount when you book.",
  },
];

const AIRPORTS = [
  "Hartsfield-Jackson Atlanta",
  "DeKalb-Peachtree (PDK)",
  "Fulton County (FTY)",
  "Gwinnett County",
];

export default function AirportPickup() {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  return (
    <section aria-labelledby="airport-pickup-heading" className="bg-white">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            variants={variant}
            className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-[#fff3c7]"
          >
            <Image
              src="/airport-pickup.jpg"
              alt="Illustration of a car arriving at an airport"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div variants={variant}>
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-foreground/45">
              Airport pickup
            </p>
            <h2
              id="airport-pickup-heading"
              className="mt-3 text-[28px] sm:text-[32px] lg:text-[40px] font-bold tracking-tight text-foreground leading-[1.15]"
            >
              Airport pickup made easy
            </h2>
            <p className="mt-5 text-[14px] sm:text-[15px] leading-relaxed text-foreground/60 max-w-md">
              Next time you fly, don&apos;t wait in line and fill out forms — pick your car up at Hartsfield-Jackson and the other major airports around Atlanta.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={variant}
          className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12"
        >
          {FEATURES.map((feature) => (
            <div key={feature.title} className="flex flex-col">
              <h3 className="text-[14px] font-semibold text-primary">
                {feature.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/60">
                {feature.body}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={variant}
          className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-3"
        >
          {AIRPORTS.map((airport) => (
            <span
              key={airport}
              className="inline-flex items-center rounded-full border border-foreground/15 bg-white px-5 py-2 text-[12.5px] font-medium text-foreground/75"
            >
              {airport}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
