"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

type Place = {
  title: string;
  body: string;
};

const PLACES: Place[] = [
  {
    title: "Piedmont Park",
    body: "189 acres of greenspace in the heart of Midtown — skyline views, weekend farmers markets, and the BeltLine just a short walk away.",
  },
  {
    title: "Atlanta BeltLine",
    body: "22-mile network of rail-trails and parks connecting 45 neighborhoods. Perfect for cycling, street art, and patio hopping.",
  },
  {
    title: "Georgia Aquarium",
    body: "One of the world's largest aquariums. Whale sharks, beluga whales, and an ocean voyager tunnel the kids won't stop talking about.",
  },
  {
    title: "World of Coca-Cola",
    body: "Downtown classic next to Centennial Olympic Park. Taste 100+ international Coke flavors and walk away with a souvenir bottle.",
  },
  {
    title: "Stone Mountain Park",
    body: "Half an hour east of the city. Hike the 1-mile trail to the summit, catch the laser show, or rent a paddle boat on the lake.",
  },
  {
    title: "Ponce City Market",
    body: "Historic Sears building turned food hall and rooftop playground. The Roof has skyline views, mini golf, and a Ferris wheel.",
  },
];

export default function ThingsToDo() {
  const prefersReducedMotion = useReducedMotion();
  const variant = prefersReducedMotion ? undefined : fadeUpIn;

  return (
    <section aria-labelledby="things-to-do-heading" className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.08,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div variants={variant}>
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-foreground/45">
              Rent cars in Atlanta, GA
            </p>
            <h2
              id="things-to-do-heading"
              className="mt-3 text-[28px] sm:text-[32px] lg:text-[40px] font-bold tracking-tight text-foreground leading-[1.15]"
            >
              Things to do and places to see in Atlanta, GA
            </h2>
            <p className="mt-5 text-[14px] sm:text-[15px] leading-relaxed text-foreground/60 max-w-md">
              Looking for the best places to explore in Atlanta? Bounce between historic neighborhoods, hike the Chattahoochee, and catch a sunset on the Ponce City Market roof — all easier with a set of keys in your pocket.
            </p>

            <motion.button
              type="button"
              variants={prefersReducedMotion ? undefined : pressable}
              initial="rest"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#f5c542] px-6 py-3 text-[13px] font-semibold text-foreground transition-colors hover:bg-[#e7b72b] cursor-pointer"
            >
              Book the perfect car
              <ArrowRight size={14} strokeWidth={2.2} />
            </motion.button>
          </motion.div>

          <motion.div
            variants={variant}
            className="relative aspect-4/3 w-full overflow-hidden rounded-2xl"
          >
            <Image
              src="/car-image-red.jpg"
              alt="Red sports car in Atlanta"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        <motion.div
          variants={variant}
          className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8"
        >
          {PLACES.map((place) => (
            <div key={place.title} className="flex flex-col">
              <h3 className="text-[15px] font-semibold text-primary">
                {place.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/60">
                {place.body}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
