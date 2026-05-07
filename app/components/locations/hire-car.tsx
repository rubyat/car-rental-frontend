"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";
import type { LocationAbout } from "@/app/lib/api/locations";

type Props = { about: LocationAbout };

export default function HireCar({ about }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  return (
    <section aria-labelledby="hire-car-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
      >
        <motion.div variants={variant} className="relative aspect-4/3 w-full overflow-hidden rounded-2xl">
          <Image
            src={about.imageUrl || "/hire-car.jpg"}
            alt={about.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>

        <motion.div variants={variant}>
          <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-foreground/50">
            {about.label}
          </p>
          <h2
            id="hire-car-heading"
            className="mt-3 text-[28px] sm:text-[32px] lg:text-[40px] font-bold tracking-tight text-foreground leading-[1.15]"
          >
            {about.headingPrefix}{" "}
            <span className="relative inline-block">
              <span className="absolute inset-x-0 bottom-1 h-[0.45em] bg-[#f5c542] z-0" aria-hidden="true" />
              <span className="relative z-10">{about.headingHighlight}</span>
            </span>
          </h2>

          <div className="mt-5 space-y-4 text-[14px] sm:text-[15px] leading-relaxed text-foreground/65">
            {about.paragraphs.map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
