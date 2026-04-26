"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Search, CalendarCheck, Smile, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { getHowItWorks, type HowItWorksData } from "@/app/lib/api/how-it-works";
import { isApiError } from "@/app/lib/api/errors";
import { AsyncListBody } from "@/app/components/shared/async-list-body";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  scaleIn,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const FALLBACK_ICONS: LucideIcon[] = [Search, CalendarCheck, Smile];

function StepCard({
  iconUrl,
  fallbackIcon: FallbackIcon,
  title,
  description,
  reduced,
}: {
  iconUrl: string;
  fallbackIcon: LucideIcon;
  title: string;
  description: string;
  reduced: boolean;
}) {
  return (
    <motion.div
      variants={reduced ? INSTANT : fadeUpIn}
      className="flex items-start gap-4 sm:gap-5 rounded-2xl bg-white ring-1 ring-foreground/5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)] px-5 py-5 sm:px-6 sm:py-6"
    >
      <div className="shrink-0 grid place-items-center w-10 h-10 rounded-xl bg-tertiary text-foreground/70">
        {iconUrl ? (
          <div className="relative w-[18px] h-[18px]">
            <Image
              src={iconUrl}
              alt=""
              fill
              className="object-contain"
              sizes="18px"
            />
          </div>
        ) : (
          <FallbackIcon size={18} strokeWidth={1.8} />
        )}
      </div>
      <div className="min-w-0">
        <h3 className="text-[15px] sm:text-[16px] font-semibold text-foreground leading-snug">
          {title}
        </h3>
        <p className="mt-1.5 text-[13px] sm:text-[13.5px] text-foreground/60 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function StepsSkeleton() {
  return (
    <div className="flex flex-col gap-4 sm:gap-5 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-start gap-4 rounded-2xl bg-white ring-1 ring-foreground/5 px-5 py-5"
        >
          <div className="shrink-0 h-10 w-10 rounded-xl bg-foreground/10" />
          <div className="flex-1 flex flex-col gap-2 pt-1">
            <div className="h-4 w-1/3 rounded bg-foreground/10" />
            <div className="h-3 w-full rounded bg-foreground/10" />
            <div className="h-3 w-4/5 rounded bg-foreground/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  const [data, setData] = useState<HowItWorksData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getHowItWorks());
    } catch (e) {
      setError(
        isApiError(e)
          ? e.message
          : e instanceof Error
            ? e.message
            : "Could not load content. Please try again.",
      );
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const imageSrc = data?.mainImageUrl ?? "/jeep.png";

  return (
    <motion.section
      aria-labelledby="how-it-works-heading"
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW_ONCE}
      variants={staggerContainer({
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      })}
      className="mx-auto max-w-6xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
    >
      <motion.div
        variants={pick(fadeUpIn)}
        className="text-center max-w-2xl mx-auto"
      >
        <h2
          id="how-it-works-heading"
          className="text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
        >
          {data?.heading ?? "How it works"}
        </h2>
        <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/60 leading-relaxed">
          {data?.subtitle ?? "Renting a luxury car has never been easier. Our streamlined process makes it simple for you to book and confirm your vehicle of choice online"}
        </p>
      </motion.div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
        <AsyncListBody
          loading={loading}
          error={error}
          onRetry={() => void load()}
          isEmpty={!data || data.steps.length === 0}
          emptyMessage="No steps to show right now."
          skeleton={<StepsSkeleton />}
        >
          <motion.div
            key={data ? "loaded" : "empty"}
            initial="hidden"
            animate="visible"
            variants={staggerContainer({
              staggerChildren: prefersReducedMotion ? 0 : 0.08,
            })}
            className="flex flex-col gap-4 sm:gap-5"
          >
            {data?.steps.map((step, i) => (
              <StepCard
                key={step.id}
                iconUrl={step.iconUrl}
                fallbackIcon={FALLBACK_ICONS[i] ?? Smile}
                title={step.title}
                description={step.description}
                reduced={!!prefersReducedMotion}
              />
            ))}
          </motion.div>
        </AsyncListBody>

        <motion.div
          variants={pick(scaleIn)}
          className="relative rounded-3xl bg-tertiary overflow-hidden min-h-[320px] sm:min-h-[380px] lg:min-h-0 flex items-center justify-center p-6 sm:p-8"
        >
          <div className="relative w-full max-w-xl aspect-5/3">
            <Image
              src={imageSrc}
              alt="Premium car available for rent"
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 90vw"
              className="object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]"
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
