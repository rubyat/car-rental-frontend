"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  TESTIMONIALS,
  TESTIMONIAL_COPY,
  type Testimonial,
} from "@/app/lib/data/testimonials";
import { IN_VIEW_ONCE, fadeUpIn, staggerContainer } from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

function GoogleMark() {
  return (
    <svg aria-label="Google review" viewBox="0 0 48 48" className="size-6">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59a14.5 14.5 0 0 1 0-9.17l-7.98-6.19A23.94 23.94 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  );
}

function TrustpilotMark() {
  return (
    <svg aria-label="Trustpilot review" viewBox="0 0 24 24" className="size-6">
      <path
        fill="#00B67A"
        d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6L12 2z"
      />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg aria-label="Facebook review" viewBox="0 0 24 24" className="size-6">
      <path
        fill="#1877F2"
        d="M24 12a12 12 0 1 0-13.88 11.86v-8.39H7.08V12h3.04V9.36c0-3 1.79-4.66 4.53-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.39A12 12 0 0 0 24 12z"
      />
    </svg>
  );
}

function SourceBadge({ source }: { source: Testimonial["source"] }) {
  if (source === "trustpilot") return <TrustpilotMark />;
  if (source === "facebook") return <FacebookMark />;
  return <GoogleMark />;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          strokeWidth={0}
          fill={i < rating ? "#F6B300" : "#E5E5E5"}
          aria-hidden
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <article className="flex h-full w-[320px] shrink-0 flex-col rounded-2xl border border-black/8 bg-tertiary p-6 sm:w-90 sm:p-7">
      <Stars rating={t.rating} />
      <div className="mt-4">
        <SourceBadge source={t.source} />
      </div>
      <p className="mt-4 text-[13.5px] leading-relaxed text-foreground/80 sm:text-[14px]">
        {t.quote}
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <div>
          <p className="text-[14.5px] font-semibold text-foreground">
            {t.author}
          </p>
          <p className="mt-0.5 text-[12.5px] text-foreground/55">{t.role}</p>
        </div>
        <div className="relative size-9 overflow-hidden rounded-full ring-1 ring-black/8">
          <Image
            src={t.avatar}
            alt=""
            fill
            sizes="36px"
            className="object-cover"
          />
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction,
  reduced,
}: {
  items: Testimonial[];
  direction: "ltr" | "rtl";
  reduced: boolean;
}) {
  const trackClass = `testimonial-marquee testimonial-marquee--${direction}`;
  const content = (
    <>
      {items.map((t) => (
        <div key={`${t.id}-a`} className="px-3">
          <TestimonialCard t={t} />
        </div>
      ))}
      {items.map((t) => (
        <div key={`${t.id}-b`} aria-hidden className="px-3">
          <TestimonialCard t={t} />
        </div>
      ))}
    </>
  );

  if (reduced) {
    return (
      <div className="flex gap-6 overflow-x-auto pb-2">
        {items.map((t) => (
          <div key={t.id} className="px-1">
            <TestimonialCard t={t} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="testimonial-marquee-group relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-white to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-white to-transparent sm:w-24" />
      <div className={trackClass}>{content}</div>
    </div>
  );
}

export default function Testimonial() {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;
  const pick = (v: Variants) => (reduced ? INSTANT : v);

  const rowA = TESTIMONIALS;
  const rowB = [...TESTIMONIALS].reverse();

  return (
    <section aria-labelledby={TESTIMONIAL_COPY.headingId} className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: reduced ? 0 : 0.08,
        })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div
          variants={pick(fadeUpIn)}
          className="mx-auto max-w-2xl text-center"
        >
          <h2
            id={TESTIMONIAL_COPY.headingId}
            className="mt-4 text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
          >
            {TESTIMONIAL_COPY.title}
          </h2>
          <p className="mt-4 text-[13px] sm:text-[14px] leading-relaxed text-foreground/60">
            {TESTIMONIAL_COPY.description}
          </p>
        </motion.div>

        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-10 flex flex-col gap-6 sm:mt-12"
        >
          <MarqueeRow items={rowA} direction="ltr" reduced={reduced} />
          {/* <MarqueeRow items={rowB} direction="rtl" reduced={reduced} /> */}
        </motion.div>
      </motion.div>
    </section>
  );
}
