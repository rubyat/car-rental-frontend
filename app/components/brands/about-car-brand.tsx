"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";
import { cn } from "@/app/lib/cn";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

export type StatEntry = {
  value: number | string;
  label: string;
  prefix?: string;
  suffix?: string;
};

type AboutCarBrandProps = {
  name: string;
  tagline: string;
  description: string;
  description2?: string;
  stats?: StatEntry[];
};

function NumericCounter({
  value,
  prefix,
  suffix,
  reduced,
}: {
  value: number;
  prefix: string;
  suffix: string;
  reduced: boolean;
}) {
  // Start at final value when motion is reduced; otherwise count up from 0.
  const [display, setDisplay] = useState(reduced ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (reduced || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        const startTime = Date.now();
        const duration = 1000;

        const tick = () => {
          const p = Math.min((Date.now() - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(eased * value));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, reduced]);

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

function StatCounter({
  value,
  prefix = "",
  suffix = "",
  reduced,
}: {
  value: number | string;
  prefix?: string;
  suffix?: string;
  reduced: boolean;
}) {
  if (typeof value === "number") {
    return <NumericCounter value={value} prefix={prefix} suffix={suffix} reduced={reduced} />;
  }
  return <span>{prefix}{value}{suffix}</span>;
}

export function AboutCarBrand({ name, tagline, description, description2, stats }: AboutCarBrandProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section aria-labelledby="about-brand-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.1 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        {/* Two-column content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20 items-start">

          {/* Left — heading + tagline */}
          <motion.div variants={reduced ? INSTANT : fadeUpIn}>
            <h2
              id="about-brand-heading"
              className="text-[36px] sm:text-[44px] lg:text-[56px] font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Drive a {name}
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] font-semibold text-foreground/50">
              {tagline}
            </p>
          </motion.div>

          {/* Right — description paragraphs */}
          <motion.div
            variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.09, delayChildren: reduced ? 0 : 0.05 })}
            className="flex flex-col gap-5"
          >
            <motion.p
              variants={reduced ? INSTANT : fadeUpIn}
              className="text-[14px] sm:text-[15px] leading-[1.85] text-foreground/65"
            >
              {description}
            </motion.p>
            {description2 && (
              <motion.p
                variants={reduced ? INSTANT : fadeUpIn}
                className="text-[14px] sm:text-[15px] leading-[1.85] text-foreground/65"
              >
                {description2}
              </motion.p>
            )}
          </motion.div>
        </div>

        {/* Stat rail — data-driven metrics from the fleet */}
        {stats && stats.length > 0 && (
          <motion.div
            variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.08 })}
            className="mt-12 sm:mt-14 lg:mt-16"
          >
            {/* Gradient rule */}
            <div className="h-px bg-linear-to-r from-transparent via-primary/35 to-transparent mb-8 sm:mb-10" />

            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={reduced ? INSTANT : fadeUpIn}
                  className={cn(
                    "flex flex-col gap-1.5 py-6 px-5 sm:py-8 sm:px-7",
                    i % 2 === 1 && "border-l border-foreground/8",
                    i >= 2 && "border-t lg:border-t-0 border-foreground/8",
                    i > 0 && i % 2 !== 0 && "lg:border-l lg:border-foreground/8",
                    i === 2 && "lg:border-l lg:border-foreground/8",
                  )}
                >
                  <dt className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] text-foreground/40 uppercase">
                    {stat.label}
                  </dt>
                  <dd className="text-[2.25rem] sm:text-[2.75rem] font-bold tracking-tight text-foreground leading-none tabular-nums">
                    <StatCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      reduced={reduced}
                    />
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
