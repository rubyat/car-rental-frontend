"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import HeroBreadcrumb from "./hero-breadcrumb";
import HeroSearch from "./hero-search";
import HeroTrustStrip from "./hero-trust-strip";
import SkylineIllustration from "./skyline-illustration";
import type { LocationHeroContent } from "./brisbane-content";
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
  { top: "24%", width: 140, duration: 2.8, delay: 0.4, opacity: 0.22 },
  { top: "52%", width: 90, duration: 3.4, delay: 1.4, opacity: 0.14 },
  { top: "74%", width: 160, duration: 2.2, delay: 0.9, opacity: 0.18 },
] as const;

type HeroProps = {
  content: LocationHeroContent;
};

export default function Hero({ content }: HeroProps) {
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
      className="relative isolate bg-secondary text-white overflow-hidden min-h-[85vh] lg:min-h-[78vh] flex flex-col"
    >
      {/* Background: topo grid overlay (hidden on mobile for perf) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden sm:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 60% 50%, black 30%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 60% 50%, black 30%, transparent 85%)",
        }}
      />

      {/* Background: light bloom (shifted right toward skyline) */}
      <motion.div
        variants={pick(heroBloom)}
        animate={prefersReducedMotion ? "visible" : ["visible", "idle"]}
        className="pointer-events-none absolute -z-10"
        style={{
          right: "20%",
          top: "45%",
          transform: "translate(50%, -50%)",
          width: "40vw",
          height: "40vw",
          maxWidth: 640,
          maxHeight: 640,
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 45%, transparent 70%)",
          filter: "blur(20px)",
        }}
        aria-hidden
      />
      {/* Breathing wrapper for bloom */}
      <motion.div
        variants={pick(heroBreathe)}
        animate={prefersReducedMotion ? "visible" : "idle"}
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden
      />

      {/* Background: speed streaks on left half */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -z-10 overflow-hidden"
          aria-hidden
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

      {/* Background: left-edge vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[8vw] -z-10"
        style={{
          background: "linear-gradient(90deg, rgba(0,0,0,0.5), transparent)",
        }}
      />

      {/* Background: soft top-bottom overlay for depth */}
      <motion.div
        variants={pick(fadeIn)}
        className="absolute inset-0 bg-linear-to-b from-secondary/30 via-transparent to-secondary/60 -z-10"
        aria-hidden
      />

      {/* Background: bottom fade to hand off into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-secondary to-transparent -z-10"
      />

      {/* Content container */}
      <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20">
        {/* Breadcrumb */}
        <HeroBreadcrumb
          items={content.breadcrumb}
          variants={pick(fadeUp)}
        />

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Eyebrow tag */}
            <motion.div
              variants={pick(fadeUp)}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full ring-1 ring-white/15 bg-white/5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-white/70">
                {content.eyebrow}
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={staggerContainer({
                staggerChildren: prefersReducedMotion ? 0 : 0.12,
                delayChildren: prefersReducedMotion ? 0 : 0.1,
              })}
              className="font-bold tracking-tight text-white text-[32px] sm:text-[44px] lg:text-[60px] leading-[1.05] max-w-xl lg:max-w-2xl mt-5"
            >
              <motion.span variants={pick(fadeUp)} className="block">
                {content.headline.line1}
              </motion.span>
              <motion.span
                variants={pick(fadeUp)}
                className="block bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent"
              >
                {content.headline.line2}
              </motion.span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={pick(fadeUp)}
              className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.6] text-white/65 max-w-md lg:max-w-lg"
            >
              {content.subheading}
            </motion.p>

            {/* Search card */}
            <HeroSearch
              quickPicks={content.quickPicks}
              containerVariants={pick(fadeUpIn)}
              chipsVariants={pick(fadeUp)}
            />

            {/* Trust strip */}
            <HeroTrustStrip
              stats={content.stats}
              variants={pick(fadeUp)}
            />
          </div>

          {/* Right column: skyline */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="max-h-[240px] lg:max-h-none overflow-hidden lg:overflow-visible">
              <SkylineIllustration pins={content.pins} />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
