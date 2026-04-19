"use client";

import { MapPin, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Button from "../ui/LegacyButton";
import { DatePicker } from "../ui/Date-picker";
import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "../../lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

function Field({
  label,
  placeholder,
  defaultValue,
}: {
  label: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className="flex-1 min-w-0 px-4 py-3 transition-colors focus-within:bg-foreground/2 rounded-xl">
      <label className="block text-[13px] text-foreground/60 mb-1.5">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <MapPin size={16} strokeWidth={1.8} className="text-foreground/60 shrink-0" />
        <input
          type="text"
          placeholder={placeholder}
          defaultValue={defaultValue}
          className="w-full bg-transparent outline-none text-[14px] text-foreground placeholder:text-foreground/40"
        />
      </div>
    </div>
  );
}

export default function BookingBar() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW_ONCE}
      variants={staggerContainer({
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      })}
      className="relative z-20 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 -mt-10 sm:-mt-12 lg:-mt-14"
    >
      <motion.div
        variants={pick(fadeUpIn)}
        className="bg-white rounded-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ring-1 ring-foreground/5"
      >
        <motion.div
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.06,
            delayChildren: prefersReducedMotion ? 0 : 0.15,
          })}
          className="flex flex-col lg:flex-row lg:items-stretch lg:divide-x divide-tertiary p-2 lg:p-3"
        >
          <motion.div variants={pick(fadeUpIn)} className="flex-1 min-w-0">
            <Field label="Pick-up Location" placeholder="Search a location" />
          </motion.div>
          <motion.div variants={pick(fadeUpIn)} className="flex-1 min-w-0">
            <DatePicker label="Pick-up date" variant="inline" />
          </motion.div>
          <motion.div variants={pick(fadeUpIn)} className="flex-1 min-w-0">
            <Field label="Drop-off Location" placeholder="Search a location" />
          </motion.div>
          <motion.div variants={pick(fadeUpIn)} className="flex-1 min-w-0">
            <DatePicker label="Drop-off date" variant="inline" />
          </motion.div>

          <motion.div
            variants={pick(fadeUpIn)}
            className="flex items-center justify-end p-2 lg:pl-4"
          >
            <motion.div
              variants={prefersReducedMotion ? undefined : pressable}
              initial="rest"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="w-full lg:w-auto"
            >
              <Button
                label="Find a Vehicle"
                icon={<ArrowRight size={14} strokeWidth={2.2} />}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 bg-primary hover:bg-[#1c1c1c] text-white ring-1 ring-white/10 text-[14px] font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
