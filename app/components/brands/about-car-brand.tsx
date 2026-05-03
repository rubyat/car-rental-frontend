"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import { IN_VIEW_ONCE, fadeUpIn, staggerContainer, strokeDraw } from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type AboutCarBrandProps = {
  name: string;
  tagline: string;
  description: string;
  description2?: string;
};

export function AboutCarBrand({ name, tagline, description, description2 }: AboutCarBrandProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-labelledby="about-brand-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.1 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        {/* Two-column content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20 items-start">

          {/* Left — heading + tagline */}
          <motion.div variants={reduced ? INSTANT : fadeUpIn}>
            <h2
              id="about-brand-heading"
              className="text-[36px] sm:text-[44px] lg:text-[56px] font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Drive a {name}
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] font-semibold text-foreground/50">
              {tagline}
            </p>
          </motion.div>

          {/* Right — description paragraphs */}
          <motion.div
            variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.09, delayChildren: reduced ? 0 : 0.05 })}
            className="flex flex-col gap-5"
          >
            <motion.p
              variants={reduced ? INSTANT : fadeUpIn}
              className="text-[14px] sm:text-[15px] leading-[1.85] text-foreground/65"
            >
              {description}
            </motion.p>
            {description2 && (
              <motion.p
                variants={reduced ? INSTANT : fadeUpIn}
                className="text-[14px] sm:text-[15px] leading-[1.85] text-foreground/65"
              >
                {description2}
              </motion.p>
            )}
          </motion.div>
        </div>

        {/* Decorative wave — draws in on scroll */}
        <motion.div
          variants={reduced ? INSTANT : fadeUpIn}
          className="mt-14 sm:mt-16 lg:mt-20 overflow-hidden"
          aria-hidden
        >
          <svg
            viewBox="0 0 1200 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full text-primary"
            preserveAspectRatio="none"
          >
            <motion.path
              variants={reduced ? undefined : strokeDraw}
              custom={0}
              d="M0 32 C80 12, 160 12, 240 32 C320 52, 400 52, 480 32 C560 12, 640 12, 720 32 C800 52, 880 52, 960 32 C1040 12, 1120 12, 1200 32"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
