"use client";

import { Car, MapPin, Clock, type LucideIcon } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { fadeUp } from "@/app/lib/motion";

type StatIcon = "car" | "pin" | "clock";

export type TrustStat = {
  label: string;
  icon: StatIcon;
};

type HeroTrustStripProps = {
  stats: TrustStat[];
  variants?: Variants;
};

const ICON_MAP: Record<StatIcon, LucideIcon> = {
  car: Car,
  pin: MapPin,
  clock: Clock,
};

export default function HeroTrustStrip({
  stats,
  variants = fadeUp,
}: HeroTrustStripProps) {
  return (
    <motion.ul
      variants={variants}
      className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] sm:text-[13px] text-white/55"
    >
      {stats.map((stat, i) => {
        const Icon = ICON_MAP[stat.icon];
        return (
          <li key={`${stat.label}-${i}`} className="flex items-center gap-2">
            <Icon size={13} className="text-white/45" aria-hidden />
            <span>{stat.label}</span>
            {i < stats.length - 1 && (
              <span
                aria-hidden
                className="h-3 w-px bg-white/15 ml-3 hidden sm:inline-block"
              />
            )}
          </li>
        );
      })}
    </motion.ul>
  );
}
