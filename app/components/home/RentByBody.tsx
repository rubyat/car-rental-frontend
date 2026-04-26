"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { getBodyTypes, type BodyTypeListItem } from "@/app/lib/api/body-types";
import { isApiError } from "@/app/lib/api/errors";
import { AsyncListBody } from "@/app/components/shared/async-list-body";
import { TileGridSkeleton } from "@/app/components/shared/tile-grid-skeleton";
import {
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
  body: BodyTypeListItem;
  reduced: boolean;
}) {
  return (
    <motion.div
      variants={reduced ? INSTANT : fadeUpIn}
      className="flex flex-col items-center"
    >
      <Link
        href={`/?bodyType=${encodeURIComponent(body.slug)}`}
        className="w-full"
      >
        <motion.div
          variants={reduced ? undefined : tileHover}
          initial="rest"
          whileHover={reduced ? undefined : "hover"}
          className="flex items-center justify-center w-full h-24 rounded-2xl bg-tertiary transition-colors duration-200 hover:bg-[#EFEFEF] cursor-pointer"
        >
          {body.iconSrc ? (
            <motion.div
              className="relative h-10 w-22 shrink-0"
              variants={reduced ? undefined : tileLogoHover}
            >
              <Image
                src={body.iconSrc}
                alt={`${body.name} body type`}
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 8vw, 20vw"
              />
            </motion.div>
          ) : (
            <span className="text-[13px] font-semibold tracking-[0.14em] text-foreground uppercase">
              {body.name}
            </span>
          )}
        </motion.div>
        <span className="mt-3 block text-center text-[13px] text-foreground/70">
          {body.name}
        </span>
      </Link>
    </motion.div>
  );
}

export default function RentByBody() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);
  const [bodyTypes, setBodyTypes] = useState<BodyTypeListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBodyTypes();
      setBodyTypes(data);
    } catch (e) {
      const message = isApiError(e)
        ? e.message
        : e instanceof Error
          ? e.message
          : "Could not load body types. Please try again.";
      setError(message);
      setBodyTypes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <motion.section
      aria-labelledby="rent-by-body-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: "0px" }}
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
          href="/"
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

      <AsyncListBody
        loading={loading}
        error={error}
        onRetry={() => void load()}
        isEmpty={bodyTypes.length === 0}
        emptyMessage="No body types to show right now."
        skeleton={
          <TileGridSkeleton
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
            aria-label="Loading body types"
          />
        }
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.06,
          })}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
        >
          {bodyTypes.map((body) => (
            <BodyTile
              key={body.id}
              body={body}
              reduced={!!prefersReducedMotion}
            />
          ))}
        </motion.div>
      </AsyncListBody>
    </motion.section>
  );
}
