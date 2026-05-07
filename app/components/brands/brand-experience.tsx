"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
  cardImageHover,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type BrandExperienceProps = {
  experience: {
    heading: string;
    description: string;
    image: { url: string; alt: string };
  };
};

export function BrandExperienceSection({ experience }: BrandExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-labelledby="brand-experience-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.12 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pb-16 sm:pb-20 lg:pb-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[55fr_45fr] lg:gap-14 items-center">

          {/* Left — car image */}
          <motion.div
            variants={reduced ? INSTANT : fadeUpIn}
            className="relative aspect-4/3 w-full overflow-hidden rounded-2xl sm:rounded-3xl"
          >
            <motion.div
              variants={reduced ? undefined : cardImageHover}
              initial="rest"
              whileHover={reduced ? undefined : "hover"}
              className="absolute inset-0"
            >
              <Image
                src={experience.image.url}
                alt={experience.image.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
                unoptimized
              />
            </motion.div>
          </motion.div>

          {/* Right — heading + description */}
          <motion.div
            variants={staggerContainer({
              staggerChildren: reduced ? 0 : 0.1,
              delayChildren: reduced ? 0 : 0.08,
            })}
            className="flex flex-col gap-5"
          >
            <motion.h2
              id="brand-experience-heading"
              variants={reduced ? INSTANT : fadeUpIn}
              className="text-[32px] sm:text-[40px] lg:text-[44px] font-bold tracking-tight text-foreground leading-[1.1]"
            >
              {experience.heading}
            </motion.h2>
            <motion.p
              variants={reduced ? INSTANT : fadeUpIn}
              className="text-[14px] sm:text-[15px] leading-[1.85] text-foreground/65 max-w-[52ch]"
            >
              {experience.description}
            </motion.p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
