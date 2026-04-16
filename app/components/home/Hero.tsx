"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Navbar from "../shared/Navbar";
import Button from "../ui/LegacyButton";
import {
  ctaIn,
  fadeDown,
  fadeIn,
  fadeUp,
  groundHaze,
  heroBloom,
  heroBreathe,
  heroCarEntry,
  speedStreak,
  staggerContainer,
} from "../../lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const STREAKS = [
  { top: "22%", width: 140, duration: 2.4, delay: 0.2, opacity: 0.28 },
  { top: "38%", width: 90, duration: 3.1, delay: 1.1, opacity: 0.18 },
  { top: "55%", width: 180, duration: 2.8, delay: 0.6, opacity: 0.32 },
  { top: "68%", width: 110, duration: 3.4, delay: 1.8, opacity: 0.2 },
  { top: "82%", width: 70, duration: 2.2, delay: 2.3, opacity: 0.15 },
] as const;

export default function Hero() {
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
      className="relative isolate bg-secondary text-white overflow-hidden min-h-screen flex flex-col"
    >
      <motion.div
        variants={
          prefersReducedMotion
            ? INSTANT
            : ({ ...heroCarEntry, ...heroBreathe } as Variants)
        }
        animate={prefersReducedMotion ? "visible" : ["visible", "idle"]}
        className="absolute inset-0 -z-10 will-change-transform"
        aria-hidden
      >
        <Image
          src="/hero-bg-mobile.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none sm:hidden"
          unoptimized
        />
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden sm:block object-cover object-center pointer-events-none select-none"
          unoptimized
        />
      </motion.div>

      <motion.div
        variants={pick(heroBloom)}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div
          className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[75vw] max-w-225 max-h-225 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,255,255,0.35), rgba(255,255,255,0.08) 45%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      </motion.div>

      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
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
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 50%, transparent 100%)",
                boxShadow: "0 0 8px rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        variants={pick(groundHaze)}
        animate={prefersReducedMotion ? "visible" : "idle"}
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] max-w-200 h-40 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.18), transparent 65%)",
          filter: "blur(12px)",
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[12vw] max-w-35 -z-10 hidden sm:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.6), transparent)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[12vw] max-w-35 -z-10 hidden sm:block"
        style={{
          background:
            "linear-gradient(270deg, rgba(0,0,0,0.6), transparent)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
        aria-hidden
      />

      <motion.div
        variants={pick(fadeIn)}
        className="absolute inset-0 bg-linear-to-b from-secondary/40 via-secondary/10 to-secondary/70"
        aria-hidden
      />

      <motion.div variants={pick(fadeDown)} className="relative z-20">
        <Navbar />
      </motion.div>

      <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-32 pb-0 flex flex-col items-center justify-start text-center">
        <motion.h1
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.15,
            delayChildren: prefersReducedMotion ? 0 : 0.8,
          })}
          className="font-bold tracking-tight text-white text-[28px] sm:text-[36px] lg:text-[56px] leading-[1.1] max-w-4xl"
        >
          <motion.span variants={pick(fadeUp)} className="block">
            Discover the world on wheels
          </motion.span>
          <motion.span variants={pick(fadeUp)} className="block">
            with our car rental service
          </motion.span>
        </motion.h1>

        {/* <motion.div
          variants={pick(ctaIn)}
          transition={prefersReducedMotion ? undefined : { delay: 1.25 }}
          className="mt-6"
        >
          <Button
            label="Book Now"
            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 bg-[#1C1C1C] hover:bg-black text-white text-[15px] font-normal transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </motion.div> */}
      </div>
    </motion.section>
  );
}
