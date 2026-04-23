"use client";

import { motion, useReducedMotion } from "motion/react";

export type LocationPinProps = {
  x: string; // e.g. "28%"
  y: string; // e.g. "32%"
  label: string;
  active?: boolean;
  pulseDelay?: number;
};

export default function LocationPin({
  x,
  y,
  label,
  active = false,
  pulseDelay = 0,
}: LocationPinProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 group"
      style={{ left: x, top: y }}
    >
      {/* Pulsing halo (skipped when reduced motion) */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-white/40 pointer-events-none"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{
            duration: 1.8,
            delay: pulseDelay,
            repeat: Infinity,
            ease: "easeOut",
          }}
          style={{ height: 32, width: 32 }}
        />
      )}

      {/* Outer ring */}
      <motion.button
        type="button"
        aria-label={`Pickup location: ${label}`}
        className="relative h-8 w-8 rounded-full bg-white/10 ring-1 ring-white/30 backdrop-blur-sm flex items-center justify-center transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <span className="h-2 w-2 rounded-full bg-white" aria-hidden />
      </motion.button>

      {/* Label chip: visible by default if active; otherwise on hover/focus */}
      <span
        className={`absolute top-1/2 -translate-y-1/2 left-full ml-3 whitespace-nowrap rounded-full bg-white text-black px-2 py-0.5 text-[10px] font-medium shadow-sm transition-opacity duration-200 ${
          active
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
