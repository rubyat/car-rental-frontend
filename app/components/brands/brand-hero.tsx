// app/components/brands/brand-hero.tsx
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import type { BrandPageData } from "@/app/lib/data/brands";
import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";

type BrandHeroProps = {
  brand: BrandPageData;
};

export function BrandHero({ brand }: BrandHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-labelledby="brand-hero-heading" className="relative overflow-hidden bg-primary text-white">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={brand.heroImage.url}
          alt={brand.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80"
        />
      </div>

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.1 })}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-24 sm:py-32 lg:py-40"
      >
        {/* Logo */}
        <motion.div
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="relative h-14 w-20 sm:h-16 sm:w-24"
        >
          <Image
            src={brand.logoSrc}
            alt={`${brand.name} logo`}
            fill
            className="object-contain"
            unoptimized
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="mt-6 text-[12px] font-medium tracking-[0.2em] text-white/70 uppercase"
        >
          {brand.tagline}
        </motion.p>

        {/* Heading */}
        <motion.h1
          id="brand-hero-heading"
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="mt-3 text-[40px] sm:text-[56px] lg:text-[72px] font-bold uppercase tracking-tight leading-[1.0]"
        >
          {brand.name}
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.001 } } } : fadeUpIn}
          className="mt-5 max-w-lg text-[14px] sm:text-[15px] text-white/70 leading-[1.7]"
        >
          {brand.description}
        </motion.p>
      </motion.div>
    </section>
  );
}
