"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronsRight, ImageIcon, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  IN_VIEW_ONCE,
  cardHover,
  cardImageHover,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type Story = {
  date: string;
  title: string;
  description: string;
  image: string;
  badge: LucideIcon;
};

const FEATURED: Story = {
  date: "Sep 08, 2024",
  title: "Weekend Escapes — Save up to 35% on premium SUV rentals",
  description:
    "Pack the family, point the wheels north, and chase the long way home. Our most popular SUVs are now available with extended-mileage packages and free second-driver add-ons across every Atlanta pickup point — perfect for the season's first long-haul road trip.",
  image: "/car/car-image-1.png",
  badge: ImageIcon,
};

const STORIES: Story[] = [
  {
    date: "Sep 08, 2024",
    title: "City Tours — Compact rentals from $20 a day",
    description:
      "Nimble, fuel-efficient picks for downtown driving and tight parking.",
    image: "/car/car-image-2.png",
    badge: ImageIcon,
  },
  {
    date: "Sep 08, 2024",
    title: "Coastal Drives — Convertibles up to 25% off midweek",
    description:
      "Open-air rentals with unlimited mileage on every shoreline route.",
    image: "/car/car-image-3.png",
    badge: ImageIcon,
  },
  {
    date: "Sep 08, 2024",
    title: "Five Best Day Trips Within Two Hours of the City",
    description:
      "Our concierge team's hand-picked itineraries, refreshed each week.",
    image: "/car/car-image-4.png",
    badge: ImageIcon,
  },
  {
    date: "Sep 08, 2024",
    title: "Mountain Routes — Rugged 4×4s save up to 25%",
    description:
      "All-weather tires, roof racks, and roadside assistance included.",
    image: "/car/car-image-5.png",
    badge: ImageIcon,
  },
];

function BadgeChip({ Icon }: { Icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="grid place-items-center w-9 h-9 rounded-full bg-primary text-white shadow-[0_6px_18px_-8px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
    >
      <Icon size={15} strokeWidth={1.8} />
    </span>
  );
}

function StoryArrow() {
  return (
    <motion.span
      initial={{ x: 0 }}
      whileHover={{ x: 3 }}
      className="grid place-items-center w-7 h-7 rounded-full text-foreground/40 group-hover:text-foreground transition-colors"
    >
      <ChevronsRight size={18} strokeWidth={2} />
    </motion.span>
  );
}

function FeaturedCard({ story, reduced }: { story: Story; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className="group h-full"
    >
      <motion.div
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex h-full flex-col rounded-3xl bg-white ring-1 ring-foreground/5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_48px_-22px_rgba(0,0,0,0.22)] transition-shadow overflow-hidden"
      >
        <div className="relative aspect-16/10 lg:aspect-auto lg:h-[58%] w-full overflow-hidden">
          <motion.div
            variants={reduced ? undefined : cardImageHover}
            className="absolute inset-0"
          >
            <Image
              src={story.image}
              alt={story.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute top-4 right-4">
            <BadgeChip Icon={story.badge} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
          <p className="text-[12px] uppercase tracking-[0.14em] text-foreground/45">
            {story.date}
          </p>
          <h3 className="mt-3 text-[20px] sm:text-[22px] lg:text-[24px] font-bold tracking-tight text-foreground leading-snug">
            {story.title}
          </h3>
          <p className="mt-4 text-[14px] sm:text-[15px] text-foreground/60 leading-[1.7] max-w-prose">
            {story.description}
          </p>
          <div className="mt-auto pt-6 flex items-center justify-between">
            <Link
              href="#"
              className="text-[13px] font-medium text-foreground/70 hover:text-foreground transition-colors"
            >
              Read story
            </Link>
            <StoryArrow />
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function StoryCard({ story, reduced }: { story: Story; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className="group h-full"
    >
      <motion.div
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex h-full flex-col rounded-3xl bg-white ring-1 ring-foreground/5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_36px_-22px_rgba(0,0,0,0.2)] transition-shadow overflow-hidden"
      >
        <div className="relative aspect-16/10 w-full overflow-hidden">
          <motion.div
            variants={reduced ? undefined : cardImageHover}
            className="absolute inset-0"
          >
            <Image
              src={story.image}
              alt={story.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute top-3 right-3">
            <BadgeChip Icon={story.badge} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-foreground/45">
            {story.date}
          </p>
          <h3 className="mt-2 text-[15px] sm:text-[16px] font-bold tracking-tight text-foreground leading-snug">
            {story.title}
          </h3>
          <p className="mt-2 text-[13px] text-foreground/60 leading-[1.6] line-clamp-3">
            {story.description}
          </p>
          <div className="mt-auto pt-4 flex items-center justify-end">
            <StoryArrow />
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function ExploreLocalArea() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <section
      aria-labelledby="explore-local-area-heading"
      className="bg-tertiary"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.1,
        })}
        className="mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div
          variants={pick(fadeUpIn)}
          className="text-center max-w-2xl mx-auto"
        >
          <h2
            id="explore-local-area-heading"
            className="text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
          >
            Explore the local area
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/60 leading-relaxed">
            Hand-picked drives, seasonal offers, and local guides — curated by our
            <br className="hidden sm:block" />
            concierge team to help you make every trip count.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.08,
            delayChildren: prefersReducedMotion ? 0 : 0.05,
          })}
          className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-5 sm:gap-6 lg:auto-rows-fr"
        >
          <div className="lg:col-span-2 lg:row-span-2">
            <FeaturedCard story={FEATURED} reduced={!!prefersReducedMotion} />
          </div>

          {STORIES.map((story, i) => (
            <StoryCard
              key={`${story.title}-${i}`}
              story={story}
              reduced={!!prefersReducedMotion}
            />
          ))}
        </motion.div>

        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-10 sm:mt-12 flex justify-center"
        >
          <motion.button
            type="button"
            variants={prefersReducedMotion ? undefined : pressable}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : "tap"}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#1c1c1c] cursor-pointer"
          >
            Select perfect car
            <ArrowRight size={14} strokeWidth={2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
