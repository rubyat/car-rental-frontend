"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { getHowItWorks, type HowItWorksData } from "@/app/lib/api/how-it-works";
import { isApiError } from "@/app/lib/api/errors";
import { AsyncListBody } from "@/app/components/shared/async-list-body";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

function Squiggle() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 12"
      width="80"
      height="12"
      className="mx-auto mt-4 text-primary/90"
    >
      <path
        d="M2 6 Q 12 0, 22 6 T 42 6 T 62 6 T 78 6"
        fill="none"
        stroke="#f5c542"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StepsSkeleton() {
  return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex flex-col gap-3">
          <div className="h-8 w-8 rounded-full bg-foreground/10" />
          <div className="h-4 w-3/4 rounded bg-foreground/10" />
          <div className="h-3 w-full rounded bg-foreground/10" />
          <div className="h-3 w-5/6 rounded bg-foreground/10" />
        </div>
      ))}
    </div>
  );
}

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  const [data, setData] = useState<HowItWorksData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getHowItWorks();
      setData(result);
    } catch (e) {
      const message = isApiError(e)
        ? e.message
        : e instanceof Error
          ? e.message
          : "Could not load content. Please try again.";
      setError(message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section aria-labelledby="how-it-works-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-6xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div variants={variant} className="text-center max-w-2xl mx-auto">
          <h2
            id="how-it-works-heading"
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-tight text-foreground leading-tight"
          >
            {data?.heading ?? "Car rental Atlanta: How it works"}
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/55 leading-relaxed">
            {data?.subtitle ?? ""}
          </p>
          <Squiggle />
        </motion.div>

        <AsyncListBody
          loading={loading}
          error={error}
          onRetry={() => void load()}
          isEmpty={!data || data.steps.length === 0}
          emptyMessage="No steps to show right now."
          skeleton={<StepsSkeleton />}
        >
          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
            {data?.steps.map((step) => (
              <motion.div key={step.id} variants={variant} className="flex flex-col">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold text-foreground bg-[#f5c542]"
                >
                  {step.number}
                </span>
                <h3 className="mt-5 text-[16px] font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/60">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </AsyncListBody>

        <motion.div variants={variant} className="mt-12 sm:mt-14 flex justify-center">
          <motion.button
            type="button"
            variants={prefersReducedMotion ? undefined : pressable}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : "tap"}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#1c1c1c] cursor-pointer"
          >
            Search cars in Atlanta, GA
            <ArrowRight size={14} strokeWidth={2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
