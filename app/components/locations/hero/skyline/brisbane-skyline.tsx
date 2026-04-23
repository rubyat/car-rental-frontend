"use client";

import { motion } from "motion/react";
import { strokeDraw } from "@/app/lib/motion";

// Brisbane skyline — stylized wire-frame.
// Three depth tiers via opacity. viewBox owned by parent (0 0 600 400).
// Each path is a motion.path with custom={i} so parent stagger propagates.
//
// Baseline: y=340 (ground line).
// Back layer: opacity-30, low shorter buildings (y=260..300).
// Mid layer: opacity-55, taller towers (y=180..260).
// Foreground: opacity-90, Brisbane Clock Tower (center-left, tall) + Story Bridge arches (right).

const BACK_LAYER = [
  "M 20 340 L 20 300 L 50 300 L 50 340 Z",
  "M 50 340 L 50 280 L 85 280 L 85 340 Z",
  "M 85 340 L 85 290 L 120 290 L 120 340 Z",
  "M 220 340 L 220 295 L 260 295 L 260 340 Z",
  "M 400 340 L 400 290 L 450 290 L 450 340 Z",
  "M 520 340 L 520 300 L 580 300 L 580 340 Z",
];

const MID_LAYER = [
  "M 120 340 L 120 230 L 155 230 L 155 340 Z",
  "M 155 340 L 155 200 L 185 200 L 185 340 Z",
  "M 260 340 L 260 220 L 295 220 L 295 340 Z",
  "M 295 340 L 295 195 L 325 195 L 325 340 Z",
  "M 325 340 L 325 215 L 355 215 L 355 340 Z",
  "M 450 340 L 450 240 L 490 240 L 490 340 Z",
  "M 490 340 L 490 210 L 520 210 L 520 340 Z",
];

// Foreground: Brisbane City Hall-inspired clock tower (center-ish).
const FOREGROUND_TOWER = [
  "M 185 340 L 185 160 L 220 160 L 220 340 Z",
  "M 195 160 L 195 140 L 210 140 L 210 160 Z", // tower cap base
  "M 202 140 L 202 125", // tower spire
];

// Foreground: Story Bridge arches (right side).
const FOREGROUND_BRIDGE = [
  "M 360 340 Q 400 280 440 340", // main arch
  "M 400 340 L 400 295", // central pillar
  "M 385 340 L 385 310", // side pillar L
  "M 415 340 L 415 310", // side pillar R
];

// Horizon hairline.
const HORIZON = "M 0 340 L 600 340";

// Window-dot accents (small fill circles).
const WINDOWS: Array<{ cx: number; cy: number }> = [
  { cx: 200, cy: 200 },
  { cx: 200, cy: 220 },
  { cx: 200, cy: 240 },
  { cx: 308, cy: 230 },
  { cx: 308, cy: 250 },
  { cx: 170, cy: 250 },
  { cx: 505, cy: 240 },
  { cx: 505, cy: 260 },
];

export default function BrisbaneSkyline() {
  const allPaths = [
    ...BACK_LAYER.map((d) => ({ d, opacity: 0.3 })),
    ...MID_LAYER.map((d) => ({ d, opacity: 0.55 })),
    ...FOREGROUND_TOWER.map((d) => ({ d, opacity: 0.9 })),
    ...FOREGROUND_BRIDGE.map((d) => ({ d, opacity: 0.9 })),
  ];

  return (
    <g
      stroke="currentColor"
      strokeWidth="1.25"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="text-white"
    >
      {/* Horizon hairline */}
      <motion.path
        d={HORIZON}
        variants={strokeDraw}
        custom={0}
        className="text-white/15"
      />
      {/* Buildings + landmarks */}
      {allPaths.map(({ d, opacity }, i) => (
        <motion.path
          key={i}
          d={d}
          variants={strokeDraw}
          custom={i + 1}
          style={{ opacity }}
        />
      ))}
      {/* Window dots */}
      {WINDOWS.map((w, i) => (
        <motion.circle
          key={`w-${i}`}
          cx={w.cx}
          cy={w.cy}
          r={1}
          fill="currentColor"
          className="text-white/40"
          stroke="none"
          variants={strokeDraw}
          custom={allPaths.length + 2 + i}
        />
      ))}
    </g>
  );
}
