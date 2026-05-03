"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

import {
  IN_VIEW_ONCE,
  fadeUpIn,
  pressable,
  staggerContainer,
} from "@/app/lib/motion";

const GOLD = "#E6D19F";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

type IconProps = { className?: string };

function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.29-.04-1.28-.12-2.44-.12-2.41 0-4.06 1.47-4.06 4.17V9.9H7.5V13h2.7v8h3.3z" />
    </svg>
  );
}

function TwitterIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M22 5.92c-.74.33-1.54.55-2.37.65a4.12 4.12 0 0 0 1.81-2.27 8.26 8.26 0 0 1-2.61 1 4.11 4.11 0 0 0-7 3.75A11.67 11.67 0 0 1 3.4 4.78a4.11 4.11 0 0 0 1.27 5.49 4.1 4.1 0 0 1-1.86-.51v.05a4.11 4.11 0 0 0 3.3 4.03 4.13 4.13 0 0 1-1.85.07 4.12 4.12 0 0 0 3.84 2.85A8.25 8.25 0 0 1 2 18.4a11.64 11.64 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.3 8.3 0 0 0 22 5.92z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.5h4v11H3v-11zm7 0h3.83v1.5h.05c.53-1 1.84-2.06 3.78-2.06 4.05 0 4.8 2.67 4.8 6.14V20.5H18.5v-5.05c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V20.5H10v-11z" />
    </svg>
  );
}

function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M23 7.2s-.22-1.56-.9-2.24c-.86-.9-1.83-.9-2.27-.95C16.67 3.75 12 3.75 12 3.75h-.01s-4.66 0-7.82.26c-.44.05-1.41.05-2.27.95C1.22 5.64 1 7.2 1 7.2S.77 9.04.77 10.87v1.72c0 1.83.23 3.67.23 3.67s.22 1.56.9 2.24c.86.9 1.99.87 2.49.97 1.81.17 7.61.22 7.61.22s4.67-.01 7.83-.27c.44-.05 1.41-.05 2.27-.95.68-.68.9-2.24.9-2.24s.23-1.84.23-3.67V10.87c0-1.83-.23-3.67-.23-3.67zM9.75 14.62V8.38l6 3.12-6 3.12z" />
    </svg>
  );
}

const LOCATIONS_COL_1: { name: string; href: string }[] = [
  { name: "Ajo",        href: "/locations" },
  { name: "Avondale",   href: "/locations" },
  { name: "Casa Grande",href: "/locations" },
  { name: "Chandler",   href: "/locations" },
  { name: "Clifton",    href: "/locations" },
];
const LOCATIONS_COL_2: { name: string; href: string }[] = [
  { name: "Douglas",  href: "/locations" },
  { name: "Flagstaff",href: "/locations" },
  { name: "Florence", href: "/locations" },
  { name: "Gila Bend",href: "/locations" },
  { name: "Globe",    href: "/locations" },
];

const NAVIGATION: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#" },
  { label: "Service", href: "#" },
  { label: "Car Type", href: "#" },
  { label: "Top Brands", href: "#" },
];

const LEGAL = ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"];

const SOCIALS = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Twitter", Icon: TwitterIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "LinkedIn", Icon: LinkedinIcon },
  { label: "YouTube", Icon: YoutubeIcon },
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="text-[18px] font-bold tracking-tight"
      style={{ color: GOLD }}
    >
      {children}
    </h3>
  );
}

function LinkItem({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-white text-[16px] hover:text-white/70 transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const pick = (v: Variants) => (prefersReducedMotion ? INSTANT : v);

  return (
    <footer className="bg-secondary text-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: prefersReducedMotion ? 0 : 0.1,
          delayChildren: prefersReducedMotion ? 0 : 0.05,
        })}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 lg:pt-24 pb-8"
      >
        {/* About */}
        <motion.div
          variants={pick(fadeUpIn)}
          className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10"
        >
          <div className="shrink-0">
            <span
              className="grid place-items-center w-20 h-20 rounded-full border"
              style={{ borderColor: GOLD }}
            >
              <Image
                src="/logo.svg"
                alt="Premier Auto Atlanta"
                width={40}
                height={40}
                style={{ width: "auto", height: "auto" }}
              />
            </span>
          </div>
          <div className="max-w-4xl">
            <Heading>About Premier Auto Atlanta</Heading>
            <p className="mt-4 text-white text-[16px] leading-[1.7]">
              Welcome to Premier Auto Atlanta &ndash; your one-stop destination
              for luxurious and reliable car rental solutions! With our wide
              selection of cars, you can explore the largest coastline in the
              world or discover stunning cityscapes in style. Our friendly
              staff is dedicated to making your Atlanta adventure a memorable
              one with no hidden fees or hassles.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-10 border-t border-white/10"
        />

        {/* Link groups + newsletter */}
        <motion.div
          variants={staggerContainer({
            staggerChildren: prefersReducedMotion ? 0 : 0.08,
            delayChildren: prefersReducedMotion ? 0 : 0.05,
          })}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
        >
          {/* Location (two sub-columns) */}
          <motion.div variants={pick(fadeUpIn)}>
            <Heading>Location</Heading>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              <ul className="space-y-4">
                {LOCATIONS_COL_1.map((city) => (
                  <LinkItem key={city.name} href={city.href}>
                    {city.name}
                  </LinkItem>
                ))}
              </ul>
              <ul className="space-y-4">
                {LOCATIONS_COL_2.map((city) => (
                  <LinkItem key={city.name} href={city.href}>
                    {city.name}
                  </LinkItem>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={pick(fadeUpIn)}>
            <Heading>Navigation</Heading>
            <ul className="mt-6 space-y-4">
              {NAVIGATION.map((item) => (
                <LinkItem key={item.label} href={item.href}>
                  {item.label}
                </LinkItem>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div variants={pick(fadeUpIn)}>
            <Heading>Legal</Heading>
            <ul className="mt-6 space-y-4">
              {LEGAL.map((item) => (
                <LinkItem key={item} href="#">
                  {item}
                </LinkItem>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={pick(fadeUpIn)}>
            <Heading>Subscribe to our newsletter</Heading>
            <p className="mt-6 text-white text-[16px] leading-[1.6]">
              Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam
              mauris sed ma
            </p>
            <form action="#" className="mt-6 flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="w-full rounded-full bg-white text-foreground placeholder:text-foreground/50 text-[15px] px-6 py-4 outline-none"
              />
              <motion.button
                type="submit"
                variants={prefersReducedMotion ? undefined : pressable}
                initial="rest"
                whileHover={prefersReducedMotion ? undefined : "hover"}
                whileTap={prefersReducedMotion ? undefined : "tap"}
                className="self-start rounded-full bg-[#5A5A5A] hover:bg-[#6A6A6A] transition-colors text-white text-[15px] font-medium px-8 py-3 cursor-pointer"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Mobile app */}
        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-20 sm:mt-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
        >
          <div className="max-w-xl">
            <h3 className="text-white text-[28px] sm:text-[32px] lg:text-[36px] font-bold tracking-tight leading-tight">
              Download our mobile app <span aria-hidden>⚡</span>
            </h3>
            <p className="mt-4 text-white text-[16px] leading-[1.6]">
              Get exclusive access to car rentals with our mobile app. Download
              now and experience convenience on the go.
            </p>
          </div>

          <motion.div
            variants={staggerContainer({
              staggerChildren: prefersReducedMotion ? 0 : 0.08,
            })}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.div
              variants={pick(fadeUpIn)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            >
              <Link
                href="#"
                aria-label="Download on the App Store"
                className="inline-flex items-center gap-3 rounded-full bg-white text-black pl-5 pr-7 py-3 hover:bg-white/90 transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="black"
                  aria-hidden
                >
                  <path d="M16.365 1.43c0 1.14-.47 2.27-1.23 3.08-.82.87-2.17 1.54-3.3 1.45-.14-1.11.41-2.27 1.16-3.04.84-.87 2.27-1.51 3.37-1.49zM20.5 17.24c-.56 1.26-.83 1.82-1.56 2.93-1.02 1.56-2.46 3.5-4.25 3.52-1.59.02-2-.99-4.16-.98-2.16.01-2.6 1-4.19.98-1.79-.02-3.16-1.78-4.18-3.33C.3 16.38-.14 10.9 2.44 8.1c1.34-1.45 3.46-2.37 5.48-2.37 2.07 0 3.37 1.01 5.08 1.01 1.66 0 2.67-1.01 5.07-1.01 1.81 0 3.74.98 5.1 2.68-4.48 2.44-3.75 8.81-2.67 8.83z" />
                </svg>
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] uppercase tracking-wide text-black/70">
                    Download on the
                  </span>
                  <span className="text-[18px] font-semibold -mt-0.5 text-black/70">
                    App Store
                  </span>
                </span>
              </Link>
            </motion.div>

            <motion.div
              variants={pick(fadeUpIn)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            >
              <Link
                href="#"
                aria-label="Get it on Google Play"
                className="inline-flex items-center gap-3 rounded-full bg-white text-black pl-5 pr-7 py-3 hover:bg-white/90 transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  aria-hidden
                >
                  <path
                    d="M3.609 1.814 13.792 12 3.61 22.186a1 1 0 0 1-.6-.916V2.73a1 1 0 0 1 .6-.916z"
                    fill="#EA4335"
                  />
                  <path
                    d="m14.854 13.062 2.652 2.652-11.35 6.43 8.698-9.082z"
                    fill="#FBBC04"
                  />
                  <path
                    d="M17.506 8.286 20.5 10a1.5 1.5 0 0 1 0 2.6l-2.994 1.714L14.854 12l2.652-3.714z"
                    fill="#4285F4"
                  />
                  <path
                    d="M6.156 1.856 17.506 8.286 14.854 10.938 6.156 1.856z"
                    fill="#34A853"
                  />
                </svg>
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] uppercase tracking-wide text-black/70">
                    Get it on
                  </span>
                  <span className="text-[18px] font-semibold -mt-0.5 text-black/70">
                    Google Play
                  </span>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-12 border-t border-white/10"
        />

        {/* Bottom bar */}
        <motion.div
          variants={pick(fadeUpIn)}
          className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-white text-[14px]">
            Copyright &copy; 2026 | All Rights Reserved
          </p>
          <motion.ul
            variants={staggerContainer({
              staggerChildren: prefersReducedMotion ? 0 : 0.05,
            })}
            className="flex items-center gap-5"
          >
            {SOCIALS.map(({ label, Icon }) => (
              <motion.li key={label} variants={pick(fadeUpIn)}>
                <motion.div
                  whileHover={
                    prefersReducedMotion ? undefined : { scale: 1.15, y: -2 }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 360, damping: 18 }}
                >
                  <Link
                    href="#"
                    aria-label={label}
                    className="text-white hover:text-white/70 transition-colors inline-block"
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </Link>
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </footer>
  );
}
