"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { getServiceBenefits, type ServiceBenefitsData } from "@/app/lib/api/service-benefits";
import { isApiError } from "@/app/lib/api/errors";
import { AsyncListBody } from "@/app/components/shared/async-list-body";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

function BenefitCard({
  title,
  description,
  iconUrl,
}: {
  title: string;
  description: string;
  iconUrl: string;
}) {
  return (
    <div className="flex flex-col items-center text-center px-2 sm:px-4">
      <div className="grid place-items-center w-12 h-12 rounded-full bg-white text-secondary">
        {iconUrl ? (
          <div className="relative w-5 h-5">
            <Image
              src={iconUrl}
              alt=""
              fill
              className="object-contain"
              sizes="20px"
            />
          </div>
        ) : (
          <Sparkles size={20} strokeWidth={1.8} />
        )}
      </div>
      <h3 className="mt-5 text-[15px] sm:text-[16px] font-semibold text-white">
        {title}
      </h3>
      <p className="mt-2.5 text-[13px] sm:text-[13.5px] text-white/60 leading-relaxed max-w-xs">
        {description}
      </p>
    </div>
  );
}

function CardsSkeleton() {
  return (
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-4 gap-10 sm:gap-6 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/10" />
          <div className="h-4 w-24 rounded bg-white/10" />
          <div className="h-3 w-32 rounded bg-white/10" />
          <div className="h-3 w-28 rounded bg-white/10" />
        </div>
      ))}
    </div>
  );
}

export default function ServiceBenefits() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  const [data, setData] = useState<ServiceBenefitsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getServiceBenefits());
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

  return (
    <section
      aria-labelledby="service-benefits-heading"
      className="bg-secondary text-white"
    >
      <motion.div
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
            id="service-benefits-heading"
            className="text-[26px] sm:text-[30px] lg:text-[36px] font-bold tracking-tight leading-tight"
          >
            {data?.heading ?? "Our Services & Benefits"}
          </h2>
          <p className="mt-4 text-[13px] sm:text-[14px] text-white/70 leading-relaxed">
            {data?.subtitle ?? "To make renting easy and hassle-free, we provide a variety of services and advantages."}
          </p>
        </motion.div>

        <AsyncListBody
          loading={loading}
          error={error}
          onRetry={() => void load()}
          isEmpty={!data || data.items.length === 0}
          emptyMessage="No benefits to show right now."
          emptyClassName="text-center text-[14px] text-white/60 mt-12"
          skeleton={<CardsSkeleton />}
        >
          <motion.div
            key={data ? "loaded" : "empty"}
            initial="hidden"
            animate="visible"
            variants={staggerContainer({
              staggerChildren: prefersReducedMotion ? 0 : 0.1,
              delayChildren: prefersReducedMotion ? 0 : 0.05,
            })}
            className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-4 gap-10 sm:gap-6"
          >
            {data?.items.map((item) => (
              <motion.div key={item.id} variants={pick(fadeUpIn)}>
                <BenefitCard
                  title={item.title}
                  description={item.description}
                  iconUrl={item.iconUrl}
                />
              </motion.div>
            ))}
          </motion.div>
        </AsyncListBody>
      </motion.div>
    </section>
  );
}
