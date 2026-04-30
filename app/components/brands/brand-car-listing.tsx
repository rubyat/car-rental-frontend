// app/components/brands/brand-car-listing.tsx
"use client";

import Image from "next/image";
import { Users, Gauge } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import type { BrandCarCard } from "@/app/lib/data/brands";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
  cardHover,
  cardImageHover,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const STAGGER_OUTER = staggerContainer({ staggerChildren: 0.07 });
const STAGGER_OUTER_REDUCED = staggerContainer({ staggerChildren: 0 });
const STAGGER_INNER = staggerContainer({ staggerChildren: 0.07, delayChildren: 0.05 });
const STAGGER_INNER_REDUCED = staggerContainer({ staggerChildren: 0, delayChildren: 0 });

type BrandCarListingProps = {
  brandName: string;
  cars: BrandCarCard[];
};

function CarCard({ car, reduced }: { car: BrandCarCard; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className="rounded-2xl p-1.5 pb-4 bg-white text-foreground shadow-[0_10px_30px_-18px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.28)] transition-shadow"
    >
      <motion.div
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex flex-col h-full"
      >
        {/* Image */}
        <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl">
          <motion.div
            variants={reduced ? undefined : cardImageHover}
            className="absolute inset-0"
          >
            <Image
              src={car.image.url}
              alt={car.image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
              unoptimized
            />
          </motion.div>
        </div>

        {/* Details */}
        <div className="mt-3 px-2 flex flex-col gap-2">
          <p className="text-[11px] font-medium tracking-[0.14em] text-foreground/50 uppercase">
            {car.category}
          </p>
          <h3 className="text-[16px] font-bold tracking-tight text-foreground leading-snug">
            {car.name}
          </h3>

          <div className="flex items-center gap-4 text-[12px] text-foreground/55">
            <span className="flex items-center gap-1.5">
              <Users size={13} strokeWidth={1.8} />
              {car.seats} seats
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge size={13} strokeWidth={1.8} />
              {car.transmission}
            </span>
          </div>

          <div className="mt-1 flex items-center justify-between">
            <span className="text-[18px] font-bold text-foreground">
              ${car.pricePerDay}
              <span className="text-[12px] font-normal text-foreground/50"> /day</span>
            </span>
            <button
              type="button"
              aria-label={`Book ${car.name}`}
              className="rounded-xl bg-primary px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
            >
              Book now
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function BrandCarListing({ brandName, cars }: BrandCarListingProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;

  return (
    <section
      aria-labelledby="brand-cars-heading"
      className="bg-tertiary py-16 sm:py-20 lg:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={reduced ? STAGGER_OUTER_REDUCED : STAGGER_OUTER}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <motion.h2
          id="brand-cars-heading"
          variants={reduced ? INSTANT : fadeUpIn}
          className="text-[26px] sm:text-[30px] lg:text-[36px] font-bold tracking-tight text-foreground"
        >
          Available {brandName} Cars
        </motion.h2>

        {cars.length === 0 ? (
          <motion.p
            variants={reduced ? INSTANT : fadeUpIn}
            className="mt-6 text-[14px] text-foreground/55"
          >
            No cars available for this brand right now.
          </motion.p>
        ) : (
          <motion.div
            variants={reduced ? STAGGER_INNER_REDUCED : STAGGER_INNER}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {cars.map((car) => (
              <CarCard key={car.id} car={car} reduced={reduced} />
            ))}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
