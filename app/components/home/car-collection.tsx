"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowRight, Gauge, GitCommitVertical, Users, Fuel } from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { cars, carCategoryTabs, type Car } from "@/app/lib/data";
import {
  IN_VIEW_ONCE,
  cardHover,
  cardImageHover,
  fadeUpIn,
  pressable,
  staggerContainer,
  tabContent,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

function Spec({
  icon: Icon,
  label,
}: {
  icon: typeof Gauge;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 min-w-0">
      <Icon size={20} strokeWidth={1.6} className="text-foreground/70" />
      <span className="text-[12px] text-foreground/70 truncate">{label}</span>
    </div>
  );
}

function CarCard({ car, reduced }: { car: Car; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className="rounded-2xl p-1.5 pb-4 bg-white text-foreground shadow-[0_10px_30px_-18px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.28)] transition-shadow"
    >
      <motion.div
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="flex flex-col h-full"
      >
        <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl">
          <motion.div
            variants={reduced ? undefined : cardImageHover}
            className="absolute inset-0"
          >
            <Image
              src={car.image}
              alt={car.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        <div className="px-2 pt-4">
          <h3 className="text-[15px] font-medium leading-snug text-foreground">
            {car.name}
          </h3>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="text-[18px] font-bold text-foreground">
              {car.price}
            </span>
            <span className="text-[12px] text-foreground/50">/day</span>
          </div>
        </div>

        <div className="mt-4 mx-1.5 grid grid-cols-4 gap-2 rounded-xl px-1 py-2 bg-tertiary">
          <Spec icon={Gauge} label={car.mileage} />
          <Spec icon={GitCommitVertical} label={car.transmission} />
          <Spec icon={Users} label={car.seats} />
          <Spec icon={Fuel} label={car.fuel} />
        </div>

        <motion.button
          type="button"
          variants={reduced ? undefined : pressable}
          whileHover={reduced ? undefined : "hover"}
          whileTap={reduced ? undefined : "tap"}
          className="mt-3 w-full rounded-full py-2.5 text-[13px] font-medium transition-colors cursor-pointer bg-white text-foreground border border-foreground/50 hover:bg-primary hover:text-white hover:border-transparent"
        >
          Rent Now
        </motion.button>
      </motion.div>
    </motion.article>
  );
}

export default function CarCollection() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);
  const [activeTab, setActiveTab] = useState<string>("popular");

  return (
    <section aria-labelledby="car-collection-heading" className="bg-tertiary">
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
            id="car-collection-heading"
            className="text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
          >
            Our Impressive Collection of Cars
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] text-foreground/60 leading-relaxed">
            Ranging from elegant sedans to powerful sports cars, all carefully selected to provide our
            <br className="hidden sm:block" />
            customers with the ultimate driving experience.
          </p>
        </motion.div>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="mt-8"
        >
          <motion.div variants={pick(fadeUpIn)}>
            <TabsList className="mx-auto flex w-full max-w-full flex-wrap justify-center gap-2 bg-transparent p-0">
              {carCategoryTabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value} asChild>
                  <motion.button
                    variants={prefersReducedMotion ? undefined : pressable}
                    whileHover={prefersReducedMotion ? undefined : "hover"}
                    whileTap={prefersReducedMotion ? undefined : "tap"}
                  >
                    {t.label}
                  </motion.button>
                </TabsTrigger>
              ))}
            </TabsList>
          </motion.div>

          <div className="mt-8 sm:mt-10">
            <AnimatePresence mode="wait">
              {carCategoryTabs.map((t) => {
                if (t.value !== activeTab) return null;
                const filtered = cars.filter((c) => c.category === t.value);
                return (
                  <TabsContent
                    key={t.value}
                    value={t.value}
                    forceMount
                    className="mt-0"
                    asChild
                  >
                    <motion.div
                      key={t.value}
                      variants={prefersReducedMotion ? INSTANT : tabContent}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      {filtered.length > 0 ? (
                        <motion.div
                          variants={staggerContainer({
                            staggerChildren: prefersReducedMotion ? 0 : 0.06,
                            delayChildren: prefersReducedMotion ? 0 : 0.05,
                          })}
                          initial="hidden"
                          animate="visible"
                          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
                        >
                          {filtered.map((car, i) => (
                            <CarCard
                              key={`${car.name}-${i}`}
                              car={car}
                              reduced={!!prefersReducedMotion}
                            />
                          ))}
                        </motion.div>
                      ) : (
                        <p className="text-center text-[14px] text-foreground/50 py-10">
                          No cars available in this category yet.
                        </p>
                      )}
                    </motion.div>
                  </TabsContent>
                );
              })}
            </AnimatePresence>
          </div>
        </Tabs>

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
            See all Cars
            <ArrowRight size={14} strokeWidth={2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
