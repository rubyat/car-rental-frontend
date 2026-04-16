"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { bodyTypes, type BodyType } from "@/app/lib/data";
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

function BodyTile({
  body,
  reduced,
}: {
  body: BodyType;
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
        <motion.div variants={reduced ? undefined : tileLogoHover}>
          <Image
            src={body.icon}
            alt={`${body.name} body type`}
            width={body.width}
            height={body.height}
            className="h-10 w-auto object-contain"
          />
        </motion.div>
      </motion.div>
      <span className="mt-3 text-[13px] text-foreground/70">{body.name}</span>
    </motion.div>
  );
}

export default function RentByBody() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <motion.section
      aria-labelledby="rent-by-body-heading"
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW_ONCE}
      variants={staggerContainer({
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      })}
      className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 lg:pt-14 pb-16"
    >
      <motion.div
        variants={pick(fadeUpIn)}
        className="flex items-center justify-between mb-6 sm:mb-8"
      >
        <h2
          id="rent-by-body-heading"
          className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-foreground"
        >
          Rent by body type
        </h2>
        <Link
          href="#"
          className="inline-flex items-center gap-1.5 text-[14px] text-foreground/80 hover:text-foreground transition-colors"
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
        {bodyTypes.map((body, i) => (
          <BodyTile
            key={`${body.name}-${i}`}
            body={body}
            reduced={!!prefersReducedMotion}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}
