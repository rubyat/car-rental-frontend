"use client";

import Image from "next/image";
import { Search, CalendarCheck, Smile, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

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

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    icon: Search,
    title: "Browse and select",
    description:
      "Choose from our wide range of premium cars, select the pickup and return dates and locations that suit you best.",
  },
  {
    icon: CalendarCheck,
    title: "Book and confirm",
    description:
      "Book your desired car with just a few clicks and receive an instant confirmation via email or SMS.",
  },
  {
    icon: Smile,
    title: "Enjoy your ride",
    description:
      "Pick up your car at the designated location and enjoy your premium driving experience with our top-quality service.",
  },
];

function StepCard({
  icon: Icon,
  title,
  description,
  reduced,
}: Step & { reduced: boolean }) {
  return (
    <motion.div
      variants={reduced ? INSTANT : fadeUpIn}
      className="flex items-start gap-4 sm:gap-5 rounded-2xl bg-white ring-1 ring-foreground/5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)] px-5 py-5 sm:px-6 sm:py-6"
    >
      <div className="shrink-0 grid place-items-center w-10 h-10 rounded-xl bg-tertiary text-foreground/70">
        <Icon size={18} strokeWidth={1.8} />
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

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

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
          How it works
        </h2>
        <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/60 leading-relaxed">
          Renting a luxury car has never been easier. Our streamlined process makes it simple for you
          <br className="hidden sm:block" />
          to book and confirm your vehicle of choice online
        </p>
      </motion.div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
        <motion.div
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.08,
          })}
          className="flex flex-col gap-4 sm:gap-5"
        >
          {STEPS.map((step) => (
            <StepCard
              key={step.title}
              {...step}
              reduced={!!prefersReducedMotion}
            />
          ))}
        </motion.div>

        <motion.div
          variants={pick(scaleIn)}
          className="relative rounded-3xl bg-tertiary overflow-hidden min-h-[320px] sm:min-h-[380px] lg:min-h-0 flex items-center justify-center p-6 sm:p-8"
        >
          <div className="relative w-full max-w-xl aspect-5/3">
            <Image
              src="/jeep.png"
              alt="Premium Jeep available for rent"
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
