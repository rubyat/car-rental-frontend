"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { fadeUp } from "@/app/lib/motion";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type HeroBreadcrumbProps = {
  items: BreadcrumbItem[];
  variants?: Variants;
};

export default function HeroBreadcrumb({
  items,
  variants = fadeUp,
}: HeroBreadcrumbProps) {
  return (
    <motion.nav
      aria-label="Breadcrumb"
      variants={variants}
      className="text-[12px] sm:text-[13px] font-medium tracking-wide text-white/50"
    >
      <ol className="flex items-center flex-wrap gap-2">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-white/80 transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "text-white/80" : ""}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span aria-hidden className="text-white/30">
                  →
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </motion.nav>
  );
}
