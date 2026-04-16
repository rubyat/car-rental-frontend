"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";

import {
  backdropFade,
  drawerPanelLeft,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";

type NavItem = {
  label: string;
  href: string;
};

type NavItemWithChildren = NavItem & {
  children?: NavItem[];
};

const NAV_ITEMS: NavItemWithChildren[] = [
  { label: "About Us", href: "#" },
  { label: "Inventory", href: "#" },
  {
    label: "Car Types",
    href: "#",
    children: [
      { label: "Exotic Car Rental", href: "#" },
      { label: "Luxury Car Rental", href: "#" },
      { label: "Luxury SUV Rental", href: "#" },
      { label: "Wedding Car Rentals", href: "#" },
      { label: "Prom Rental Cars", href: "#" },
    ],
  },
  { label: "Top Brands", href: "#" },
  { label: "LA Locations", href: "#" },
  { label: "Contact Us", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Our App", href: "#" },
];

const itemVariants: Variants = fadeUpIn;

export default function NavDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>("Car Types");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            key="backdrop"
            variants={backdropFade}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            aria-hidden
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            variants={drawerPanelLeft}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-y-0 left-0 w-full sm:w-[380px] lg:w-[600px] bg-secondary text-white shadow-[0_0_60px_rgba(0,0,0,0.5)] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 sm:px-8 py-5">
              <span className="sr-only">Menu</span>
              <div className="w-10 h-10" aria-hidden />
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="grid place-items-center w-10 h-10 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer"
              >
                <X size={22} strokeWidth={2} />
              </button>
            </div>

            <motion.nav
              variants={staggerContainer({
                staggerChildren: 0.05,
                delayChildren: 0.15,
              })}
              initial="hidden"
              animate="visible"
              className="flex-1 overflow-y-auto px-6 sm:px-8 pb-10"
            >
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const isExpandable = !!item.children?.length;
                  const isOpen = expanded === item.label;

                  return (
                    <motion.li
                      key={item.label}
                      variants={itemVariants}
                      className="py-4 sm:py-4 border-b border-white/10 last:border-b-0"
                    >
                      {isExpandable ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setExpanded(isOpen ? null : item.label)
                            }
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between text-left text-[18px] sm:text-[20px] font-medium text-white/90 hover:text-white transition-colors"
                          >
                            <span>{item.label}</span>
                            <motion.span
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.25 }}
                              className="inline-flex"
                            >
                              <ChevronDown size={20} strokeWidth={2} />
                            </motion.span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                key="children"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
                                  {item.children!.map((child) => (
                                    <li key={child.label}>
                                      <Link
                                        href={child.href}
                                        onClick={onClose}
                                        className="text-[14px] text-white/60 hover:text-white transition-colors"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="block text-[18px] sm:text-[20px] font-medium text-white/90 hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
