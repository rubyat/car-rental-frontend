"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Building2,
  Music,
  Palmtree,
  TreeDeciduous,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

type City = {
  name: string;
  icon: LucideIcon;
  highlighted?: boolean;
};

const CITIES: City[] = [
  { name: "Miami", icon: Palmtree },
  { name: "Nashville", icon: Music },
  { name: "New Orleans", icon: Waypoints },
  { name: "Charlotte", icon: Building2, highlighted: true },
  { name: "Orlando", icon: Palmtree },
  { name: "Savannah", icon: TreeDeciduous },
];

export default function BrowseCar() {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  return (
    <section aria-labelledby="browse-car-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.06,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.h2
          id="browse-car-heading"
          variants={variant}
          className="text-center text-[20px] sm:text-[22px] lg:text-[24px] font-bold tracking-tight text-foreground leading-tight"
        >
          Browse other car hire locations in the US
        </motion.h2>

        <motion.div
          variants={variant}
          className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5"
        >
          {CITIES.map((city) => {
            const Icon = city.icon;
            const isActive = city.highlighted;
            return (
              <motion.button
                key={city.name}
                type="button"
                variants={prefersReducedMotion ? undefined : pressable}
                initial="rest"
                whileHover={prefersReducedMotion ? undefined : "hover"}
                whileTap={prefersReducedMotion ? undefined : "tap"}
                className={`group flex flex-col items-center gap-4 rounded-2xl border px-4 py-6 text-center transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#f5c542] bg-[#fff8e1]"
                    : "border-foreground/10 bg-white hover:border-foreground/20"
                }`}
              >
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#fff3c7]">
                  <Icon size={28} strokeWidth={1.5} className="text-foreground/75" />
                </span>
                <span className="flex flex-col items-center gap-1">
                  <span className="text-[13.5px] font-medium text-foreground">
                    Hire a car in
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-foreground/45">
                    {city.name}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
