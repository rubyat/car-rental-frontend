"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";
import type { LocationAirport } from "@/app/lib/api/locations";

type Props = { airport: LocationAirport };

export default function AirportPickup({ airport }: Props) {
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
              src={airport.imageUrl || "/airport-pickup.jpg"}
              alt={airport.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div variants={variant}>
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-foreground/45">
              {airport.label}
            </p>
            <h2
              id="airport-pickup-heading"
              className="mt-3 text-[28px] sm:text-[32px] lg:text-[40px] font-bold tracking-tight text-foreground leading-[1.15]"
            >
              {airport.heading}
            </h2>
            <p className="mt-5 text-[14px] sm:text-[15px] leading-relaxed text-foreground/60 max-w-md">
              {airport.description}
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={variant}
          className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12"
        >
          {airport.features.map((feature) => (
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
          {airport.airports.map((name) => (
            <span
              key={name}
              className="inline-flex items-center rounded-full border border-foreground/15 bg-white px-5 py-2 text-[12.5px] font-medium text-foreground/75"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
