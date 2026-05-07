"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

import type { FaqItem } from "@/app/lib/api/faqs";
import {
  IN_VIEW_ONCE,
  EASE_OUT_EXPO,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const FAQ_HEADING_ID = "faq-heading";

function FaqRow({
  item,
  isOpen,
  onToggle,
  reduced,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  reduced: boolean;
}) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-trigger-${item.id}`;

  return (
    <motion.div
      variants={reduced ? INSTANT : fadeUpIn}
      className="rounded-lg border border-black/8 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_10px_30px_-18px_rgba(0,0,0,0.15)]"
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
      >
        <span className="text-[14px] sm:text-[15px] font-semibold text-foreground leading-snug">
          {item.title}
        </span>
        <span className="mt-0.5 grid size-6 shrink-0 place-items-center text-foreground/70">
          <motion.span
            animate={reduced ? undefined : { rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="inline-flex"
          >
            <Plus size={18} strokeWidth={2} />
          </motion.span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={reduced ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 -mt-1 text-[13px] leading-relaxed text-foreground/65 sm:px-6 sm:pb-6">
              {item.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq({
  sectionTitle,
  items,
}: {
  sectionTitle: string;
  items: FaqItem[];
}) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  return (
    <section aria-labelledby={FAQ_HEADING_ID} className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: reduced ? 0 : 0.08,
        })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.h2
          id={FAQ_HEADING_ID}
          variants={reduced ? INSTANT : fadeUpIn}
          className="whitespace-pre-line text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
        >
          {sectionTitle}
        </motion.h2>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
          <motion.div
            variants={staggerContainer({
              staggerChildren: reduced ? 0 : 0.06,
              delayChildren: reduced ? 0 : 0.04,
            })}
            className="flex flex-col gap-3.5"
          >
            {items.map((item) => (
              <FaqRow
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() =>
                  setOpenId((current) => (current === item.id ? null : item.id))
                }
                reduced={reduced}
              />
            ))}
          </motion.div>

          {/* <SidebarCard reduced={reduced} /> */}
        </div>
      </motion.div>
    </section>
  );
}
