"use client";

import { Sparkles, Wallet, BadgeCheck, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const BENEFITS: Benefit[] = [
  {
    icon: Sparkles,
    title: "Quality Choice",
    description:
      "We offer a wide range of high-quality vehicles to choose from, including luxury cars, SUVs, vans, and more.",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    description:
      "Our rental rates are highly competitive and affordable, allowing our customers to enjoy their trips without breaking the bank.",
  },
  {
    icon: BadgeCheck,
    title: "Convenient Online Booking",
    description:
      "With our easy-to-use online booking system, customers can quickly and conveniently reserve their rental car from anywhere, anytime.",
  },
  {
    icon: Sparkles,
    title: "Flexible Rental Terms",
    description:
      "We offer flexible rental terms to accommodate our customers' needs, whether they require a car for a day, a week, or even longer.",
  }
];

function BenefitCard({ icon: Icon, title, description }: Benefit) {
  return (
    <div className="flex flex-col items-center text-center px-2 sm:px-4">
      <div className="grid place-items-center w-12 h-12 rounded-full bg-white text-secondary">
        <Icon size={20} strokeWidth={1.8} />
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

export default function ServiceBenefits() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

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
            Our Services & Benefits
          </h2>
          <p className="mt-4 text-[13px] sm:text-[14px] text-white/70 leading-relaxed">
            To make renting easy and hassle-free, we provide a variety of services and advantages. We
            <br className="hidden sm:block" />
            have you covered with a variety of vehicles and flexible rental terms.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.1,
            delayChildren: prefersReducedMotion ? 0 : 0.05,
          })}
          className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-4 gap-10 sm:gap-6"
        >
          {BENEFITS.map((b) => (
            <motion.div key={b.title} variants={pick(fadeUpIn)}>
              <BenefitCard {...b} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
