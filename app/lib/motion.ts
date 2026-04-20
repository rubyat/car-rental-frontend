import type { Transition, Variants } from "motion/react";

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  xs: 0.2,
  sm: 0.35,
  md: 0.55,
  lg: 0.8,
  xl: 1.2,
} as const;

export const STAGGER = {
  tight: 0.06,
  normal: 0.1,
  loose: 0.16,
} as const;

type StaggerOptions = {
  staggerChildren?: number;
  delayChildren?: number;
};

export function staggerContainer({
  staggerChildren = STAGGER.normal,
  delayChildren = 0,
}: StaggerOptions = {}): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

const defaultTransition: Transition = {
  duration: DURATION.md,
  ease: EASE_OUT_EXPO,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: defaultTransition },
};

export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { ...defaultTransition, duration: DURATION.sm } },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { ...defaultTransition, duration: DURATION.sm } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.lg, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.xl, ease: EASE_OUT },
  },
};

export const ctaIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 22, mass: 0.9 },
  },
};

export const heroCarEntry: Variants = {
  hidden: { opacity: 0, scale: 1.18 },
  visible: {
    opacity: 0.95,
    scale: 1,
    transition: { duration: 1.6, ease: EASE_OUT_EXPO },
  },
};

export const heroBreathe: Variants = {
  idle: {
    scale: [1, 1.015, 1],
    y: [0, -2, 0],
    transition: {
      duration: 7,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "loop",
    },
  },
};

export const heroBloom: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: [0, 0.6, 0.35],
    scale: 1,
    transition: {
      duration: 1.8,
      delay: 0.4,
      ease: EASE_OUT,
      times: [0, 0.55, 1],
    },
  },
};

export const groundHaze: Variants = {
  idle: {
    opacity: [0.1, 0.22, 0.1],
    scaleX: [0.95, 1.05, 0.95],
    transition: {
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "loop",
    },
  },
};

type StreakConfig = {
  duration: number;
  delay: number;
  opacity: number;
};

export const fadeUpIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.md, ease: EASE_OUT_EXPO },
  },
};

export const tileHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -4,
    scale: 1.03,
    transition: { type: "spring", stiffness: 320, damping: 22 },
  },
} satisfies Variants;

export const tileLogoHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.08,
    transition: { type: "spring", stiffness: 320, damping: 20 },
  },
} satisfies Variants;

export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.02,
    transition: { type: "spring", stiffness: 280, damping: 24 },
  },
} satisfies Variants;

export const cardImageHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
} satisfies Variants;

export const pressable = {
  rest: { scale: 1 },
  hover: { scale: 1.03, transition: { duration: 0.2, ease: EASE_OUT } },
  tap: { scale: 0.97, transition: { duration: 0.1, ease: EASE_OUT } },
} satisfies Variants;

export const tabContent: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.15, ease: EASE_OUT },
  },
};

export const IN_VIEW_ONCE = { once: true, margin: "-15% 0px" } as const;

export const backdropFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
};

export const drawerPanelLeft: Variants = {
  hidden: { x: "-100%" },
  visible: {
    x: 0,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO },
  },
  exit: {
    x: "-100%",
    transition: { duration: 0.3, ease: EASE_OUT },
  },
};

export function speedStreak({ duration, delay, opacity }: StreakConfig): Variants {
  return {
    hidden: { x: "-30vw", opacity: 0 },
    visible: {
      x: ["-30vw", "130vw"],
      opacity: [0, opacity, opacity, 0],
      transition: {
        duration,
        delay,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
        times: [0, 0.15, 0.85, 1],
      },
    },
  };
}

export const strokeDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.4, delay: i * 0.08, ease: EASE_OUT_EXPO },
      opacity: { duration: 0.2, delay: i * 0.08 },
    },
  }),
};
