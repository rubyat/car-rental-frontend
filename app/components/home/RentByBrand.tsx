"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { brands, type Brand } from "@/app/lib/data";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  staggerContainer,
  tileHover,
  tileLogoHover,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

function BrandTile({
  brand,
  reduced,
}: {
  brand: Brand;
  reduced: boolean;
}) {
  return (
    <motion.div
      variants={reduced ? INSTANT : fadeUpIn}
      className="flex flex-col items-center"
    >
      <motion.div
        variants={reduced ? undefined : tileHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex items-center justify-center w-full h-24 rounded-2xl bg-tertiary transition-colors duration-200 hover:bg-[#EFEFEF] cursor-pointer"
      >
        {brand.logo ? (
          <motion.div variants={reduced ? undefined : tileLogoHover}>
            <Image
              src={brand.logo}
              alt={`${brand.name} logo`}
              width={brand.width ?? 48}
              height={brand.height ?? 36}
              className="h-9 w-auto object-contain"
            />
          </motion.div>
        ) : (
          <span className="text-[13px] font-semibold tracking-[0.14em] text-foreground uppercase">
            {brand.name}
          </span>
        )}
      </motion.div>
      <span className="mt-3 text-[13px] text-foreground/70">{brand.name}</span>
    </motion.div>
  );
}

export default function RentByBrand() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <motion.section
      aria-labelledby="rent-by-brands-heading"
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW_ONCE}
      variants={staggerContainer({
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      })}
      className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 pt-16 sm:pt-20 lg:pt-24 pb-16"
    >
      <motion.div
        variants={pick(fadeUpIn)}
        className="flex items-center justify-between mb-6 sm:mb-8"
      >
        <h2
          id="rent-by-brands-heading"
          className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-foreground"
        >
          Rent by Brands
        </h2>
        <Link
          href="#"
          className="inline-flex items-center gap-1.5 text-[14px] text-foreground/80 hover:text-foreground transition-colors group"
        >
          View all
          <motion.span
            initial={{ x: 0 }}
            whileHover={prefersReducedMotion ? undefined : { x: 2 }}
            className="inline-flex"
          >
            <ArrowRight size={14} strokeWidth={2} />
          </motion.span>
        </Link>
      </motion.div>

      <motion.div
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.06,
        })}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
      >
        {brands.map((brand) => (
          <BrandTile
            key={brand.name}
            brand={brand}
            reduced={!!prefersReducedMotion}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}
