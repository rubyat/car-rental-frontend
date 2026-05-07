"use client";

import { ArrowUpRight, Car } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { DatePicker } from "@/app/components/ui/Date-picker";
import { fadeUpIn, fadeUp, pressable } from "@/app/lib/motion";

type HeroSearchProps = {
  quickPicks: string[];
  containerVariants?: Variants;
  chipsVariants?: Variants;
};

export default function HeroSearch({
  quickPicks,
  containerVariants = fadeUpIn,
  chipsVariants = fadeUp,
}: HeroSearchProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-7 w-full max-w-xl">
      <motion.div
        variants={containerVariants}
        className="bg-white/8 backdrop-blur-xl rounded-2xl ring-1 ring-white/12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-stretch sm:divide-x divide-white/10 p-2">
          {/* Pick-up date */}
          <div className="flex-1 min-w-0">
            <DatePicker
              label="Pick-up"
              variant="dark-inline"
              placeholder="Select date"
            />
          </div>

          {/* Drop-off date */}
          <div className="flex-1 min-w-0">
            <DatePicker
              label="Drop-off"
              variant="dark-inline"
              placeholder="Select date"
            />
          </div>

          {/* Vehicle type */}
          <div className="flex-1 min-w-0 px-4 py-2.5 rounded-xl transition-colors focus-within:bg-white/6">
            <label
              htmlFor="vehicle-type"
              className="block text-[11px] text-white/50 mb-1 tracking-wide uppercase"
            >
              Vehicle
            </label>
            <div className="flex items-center gap-2">
              <Car size={14} className="text-white/45 shrink-0" aria-hidden />
              <select
                id="vehicle-type"
                defaultValue=""
                className="w-full bg-transparent outline-none text-[14px] text-white appearance-none cursor-pointer"
              >
                <option value="" className="text-black">
                  Any type
                </option>
                <option value="sedan" className="text-black">
                  Sedan
                </option>
                <option value="suv" className="text-black">
                  SUV
                </option>
                <option value="hatchback" className="text-black">
                  Hatchback
                </option>
                <option value="ute" className="text-black">
                  Ute
                </option>
                <option value="electric" className="text-black">
                  Electric
                </option>
              </select>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-end p-2 sm:pl-3">
            <motion.button
              type="button"
              aria-label="Find a car"
              initial="rest"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              variants={prefersReducedMotion ? undefined : {
                rest: { scale: 1 },
                hover: { scale: 1.06, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } },
                tap: { scale: 0.95, transition: { duration: 0.1 } },
              }}
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br from-white to-white/85 text-black shadow-[0_0_0_0px_rgba(255,255,255,0)] hover:shadow-[0_0_0_3px_rgba(255,255,255,0.18),0_4px_20px_rgba(0,0,0,0.3)] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 group overflow-hidden cursor-pointer"
            >
              <motion.span
                variants={prefersReducedMotion ? undefined : {
                  rest: { x: 0, y: 0 },
                  hover: { x: 2, y: -2, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="inline-flex"
              >
                <ArrowUpRight size={16} strokeWidth={2.3} />
              </motion.span>
            </motion.button>
            <motion.button
              type="button"
              variants={prefersReducedMotion ? undefined : pressable}
              initial="rest"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="sm:hidden w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-medium text-[14px] py-3 hover:bg-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Find a car
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Quick picks */}
      <motion.div
        variants={chipsVariants}
        className="mt-3 text-[12px] text-white/45 flex flex-wrap items-center gap-2"
      >
        <span>Popular:</span>
        {quickPicks.map((pick) => (
          <button
            key={pick}
            type="button"
            className="rounded-full ring-1 ring-white/15 px-2.5 py-1 text-white/70 hover:text-white hover:ring-white/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {pick}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
