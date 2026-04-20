"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import BrisbaneSkyline from "./skyline/brisbane-skyline";
import LocationPin, { type LocationPinProps } from "./skyline/location-pin";
import TopoMesh from "./skyline/topo-mesh";
import { staggerContainer } from "@/app/lib/motion";

type SkylineIllustrationProps = {
  pins: Array<Omit<LocationPinProps, "pulseDelay">>;
};

const traceDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 2, ease: "easeInOut" },
      opacity: { duration: 0.3 },
    },
  },
};

export default function SkylineIllustration({ pins }: SkylineIllustrationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative w-full aspect-[5/4] lg:aspect-[4/3]">
      {/* Topo mesh backdrop */}
      <div className="absolute inset-0 hidden lg:block text-white">
        <TopoMesh />
      </div>

      {/* Light bloom behind tallest tower */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: prefersReducedMotion ? 0.45 : [0, 0.55, 0.45] }}
        transition={{
          duration: prefersReducedMotion ? 0.001 : 1.8,
          delay: prefersReducedMotion ? 0 : 0.95,
          times: prefersReducedMotion ? undefined : [0, 0.55, 1],
        }}
        className="absolute pointer-events-none"
        style={{
          left: "28%",
          top: "30%",
          width: "35%",
          height: "45%",
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.22), transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      {/* Skyline SVG with per-path stagger via parent variants */}
      <motion.svg
        viewBox="0 0 600 400"
        className="absolute inset-0 w-full h-full"
        initial="hidden"
        animate="visible"
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.95,
        })}
        aria-hidden
      >
        <BrisbaneSkyline />

        {/* Dashed route trace connecting pins. Hand-curved path. */}
        {!prefersReducedMotion && (
          <motion.path
            d="M 168 128 Q 280 100 348 192 Q 410 220 468 152"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 4"
            fill="none"
            className="text-white/20"
            variants={traceDraw}
            transition={{ delay: 2.4 }}
          />
        )}
      </motion.svg>

      {/* Pins layered on top. Mobile hides the middle pin. */}
      {pins.map((pin, i) => {
        const isMiddle = i === 1;
        return (
          <div
            key={pin.label}
            className={isMiddle ? "hidden lg:block" : ""}
          >
            <LocationPin {...pin} pulseDelay={i * 0.9} />
          </div>
        );
      })}
    </div>
  );
}
