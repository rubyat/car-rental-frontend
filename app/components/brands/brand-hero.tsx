// app/components/brands/brand-hero.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

import HeroSearch from "@/app/components/locations/hero/hero-search";
import {
  fadeIn,
  fadeUp,
  fadeUpIn,
  heroBloom,
  heroBreathe,
  speedStreak,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const STREAKS = [
  { top: "22%", width: 140, duration: 2.8, delay: 0.4, opacity: 0.22 },
  { top: "50%", width: 90, duration: 3.4, delay: 1.4, opacity: 0.14 },
  { top: "72%", width: 160, duration: 2.2, delay: 0.9, opacity: 0.18 },
] as const;

const DEFAULT_QUICK_PICKS = ["Sedan", "SUV", "Hatchback", "Ute", "Electric"];

type BrandHeroBrand = {
  name: string;
  logoSrc: string;
  heroTagline: string;
  heroDescription: string;
  heroImage?: { url: string; alt: string };
};

type BrandHeroProps = {
  brand: BrandHeroBrand;
  quickPicks?: string[];
};

export function BrandHero({
  brand,
  quickPicks = DEFAULT_QUICK_PICKS,
}: BrandHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={staggerContainer({
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      })}
      aria-labelledby="brand-hero-heading"
      className="relative isolate bg-secondary text-white overflow-hidden min-h-[85vh] flex flex-col"
    >
      {/* Topo grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden sm:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 60% 50%, black 30%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 60% 50%, black 30%, transparent 85%)",
        }}
      />

      {/* Light bloom — breathes after entrance */}
      <motion.div
        variants={
          prefersReducedMotion
            ? INSTANT
            : ({ ...heroBloom, ...heroBreathe } as Variants)
        }
        animate={prefersReducedMotion ? "visible" : ["visible", "idle"]}
        aria-hidden
        className="pointer-events-none absolute -z-10"
        style={{
          right: "15%",
          top: "50%",
          transform: "translate(50%, -50%)",
          width: "40vw",
          height: "40vw",
          maxWidth: 640,
          maxHeight: 640,
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 45%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Speed streaks */}
      {!prefersReducedMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -z-10 overflow-hidden"
        >
          {STREAKS.map((s, i) => (
            <motion.div
              key={i}
              variants={speedStreak({
                duration: s.duration,
                delay: s.delay,
                opacity: s.opacity,
              })}
              initial="hidden"
              animate="visible"
              className="absolute h-px will-change-transform"
              style={{
                top: s.top,
                width: s.width,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)",
                boxShadow: "0 0 8px rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      )}

      {/* Left-edge vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[8vw] -z-10"
        style={{
          background: "linear-gradient(90deg, rgba(0,0,0,0.5), transparent)",
        }}
      />

      {/* Top-bottom depth overlay */}
      <motion.div
        variants={pick(fadeIn)}
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-secondary/30 via-transparent to-secondary/60 -z-10"
      />

      {/* Bottom fade into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-secondary to-transparent -z-10"
      />

      {/* Content */}
      <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20">
        {/* Breadcrumb */}
        <motion.nav
          variants={pick(fadeUp)}
          aria-label="Breadcrumb"
          className="text-[12px] sm:text-[13px] font-medium tracking-wide text-white/50"
        >
          <ol className="flex items-center flex-wrap gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="hover:text-white/80 transition-colors">
                Home
              </Link>
              <span aria-hidden className="text-white/30">
                →
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Link
                href="/#rent-by-brands-heading"
                className="hover:text-white/80 transition-colors"
              >
                Brands
              </Link>
              <span aria-hidden className="text-white/30">
                →
              </span>
            </li>
            <li>
              <span aria-current="page" className="text-white/80">
                {brand.name}
              </span>
            </li>
          </ol>
        </motion.nav>

        {/* Two-column grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left — text content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Eyebrow pill */}
            <motion.div
              variants={pick(fadeUp)}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full ring-1 ring-white/15 bg-white/5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse motion-reduce:animate-none" />
              <span className="text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-white/70">
             RENT BY BRAND
              </span>
            </motion.div>

            {/* H1 — two-line with gradient on brand name */}
            <motion.h1
              id="brand-hero-heading"
              variants={staggerContainer({
                staggerChildren: prefersReducedMotion ? 0 : 0.12,
                delayChildren: prefersReducedMotion ? 0 : 0.1,
              })}
              className="mt-5 font-bold tracking-tight text-white text-[36px] sm:text-[48px] lg:text-[64px] leading-[1.05]"
            >
              <motion.span variants={pick(fadeUp)} className="block">
                   {brand.heroTagline}
              </motion.span>
            </motion.h1>

            {/* Sub-heading */}
            <motion.p
              variants={pick(fadeUp)}
              className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.65] text-white/60 max-w-md lg:max-w-lg"
            >
              {brand.heroDescription}
            </motion.p>

            {/* Search card */}
            <HeroSearch
              quickPicks={quickPicks}
              containerVariants={pick(fadeUpIn)}
              chipsVariants={pick(fadeUp)}
            />
          </div>

          {/* Right — hero image or logo fallback */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center lg:justify-end">
            <motion.div
              variants={pick(fadeUpIn)}
              className="relative flex items-center justify-center w-full"
            >
              {brand.heroImage?.url ? (
                <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={brand.heroImage.url}
                    alt={brand.heroImage.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                    unoptimized
                  />
                  {/* Subtle dark overlay for depth */}
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-secondary/40 to-transparent" />
                  {/* Logo badge overlaid bottom-left */}
                  {brand.logoSrc && (
                    <div className="absolute bottom-4 left-4 h-10 w-16 sm:h-12 sm:w-20">
                      <Image
                        src={brand.logoSrc}
                        alt={`${brand.name} logo`}
                        fill
                        sizes="80px"
                        className="object-contain brightness-0 invert drop-shadow-lg"
                        unoptimized
                      />
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Soft glow ring behind logo */}
                  <div
                    aria-hidden
                    className="absolute rounded-full bg-white/10 blur-3xl"
                    style={{ width: "120%", height: "120%" }}
                  />
                  <div className="relative h-36 w-56 sm:h-44 sm:w-64 lg:h-56 lg:w-80">
                    <Image
                      src={brand.logoSrc}
                      alt={`${brand.name} logo`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 224px"
                      className="object-contain brightness-0 invert drop-shadow-2xl"
                      unoptimized
                    />
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
