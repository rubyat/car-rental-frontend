"use client";

import Image from "next/image";
import { Gauge, GitCommitVertical, Users, Fuel } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
  cardHover,
  cardImageHover,
  pressable,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type BrandCarCard = {
  id: string;
  name: string;
  image: { url: string; alt: string };
  pricePerDay: number;
  transmission: "Automatic" | "Manual";
  seats: number;
  category: string;
  mileage?: string;
  fuel?: string;
};

function Spec({ icon: Icon, label }: { icon: typeof Gauge; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 min-w-0">
      <Icon size={20} strokeWidth={1.6} className="text-foreground/70" />
      <span className="text-[12px] text-foreground/70 truncate">{label}</span>
    </div>
  );
}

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

        <div className="px-2 pt-4">
          <h3 className="text-[15px] font-medium leading-snug text-foreground">
            {car.name}
          </h3>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="text-[18px] font-bold text-foreground">
              ${car.pricePerDay}
            </span>
            <span className="text-[12px] text-foreground/50">/day</span>
          </div>
        </div>

        <div className="mt-4 mx-1.5 grid grid-cols-4 gap-2 rounded-xl px-1 py-2 bg-tertiary">
          <Spec icon={Gauge} label={car.mileage ?? "—"} />
          <Spec icon={GitCommitVertical} label={car.transmission} />
          <Spec icon={Users} label={`${car.seats} seats`} />
          <Spec icon={Fuel} label={car.fuel ?? "—"} />
        </div>

        <motion.button
          type="button"
          variants={reduced ? undefined : pressable}
          whileHover={reduced ? undefined : "hover"}
          whileTap={reduced ? undefined : "tap"}
          aria-label={`Rent ${car.name}`}
          className="mt-3 w-full rounded-full py-2.5 text-[13px] font-medium transition-colors cursor-pointer bg-white text-foreground border border-foreground/50 hover:bg-primary hover:text-white hover:border-transparent"
        >
          Rent Now
        </motion.button>
      </motion.div>
    </motion.article>
  );
}

type BrandCarListingProps = {
  brandName: string;
  cars: BrandCarCard[];
};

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
        variants={staggerContainer({ staggerChildren: reduced ? 0 : 0.07 })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <motion.div
          variants={reduced ? INSTANT : fadeUpIn}
          className="text-center max-w-2xl mx-auto"
        >
          <h2
            id="brand-cars-heading"
            className="text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
          >
            {brandName} Rental
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/60 leading-relaxed">
            Choose from our handpicked {brandName} fleet — every car is
            inspected, insured, and ready to go.
          </p>
        </motion.div>

        {cars.length === 0 ? (
          <motion.p
            variants={reduced ? INSTANT : fadeUpIn}
            className="mt-10 text-center text-[14px] text-foreground/55"
          >
            No cars available for this brand right now. Check back soon.
          </motion.p>
        ) : (
          <motion.div
            variants={staggerContainer({
              staggerChildren: reduced ? 0 : 0.06,
              delayChildren: reduced ? 0 : 0.05,
            })}
            className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 sm:gap-6"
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
