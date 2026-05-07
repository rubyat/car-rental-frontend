"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Equal, Phone, Mail, MapPin, User } from "lucide-react";

import NavDrawer from "./NavDrawer";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { cn } from "@/app/lib/cn";

function IconButton({
  children,
  label,
  href = "#",
  scrolled,
}: {
  children: React.ReactNode;
  label: string;
  href?: string;
  scrolled: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={href}
          aria-label={label}
          className={cn(
            "grid place-items-center w-10 h-10 rounded-full border transition-colors",
            "border-foreground/25 text-foreground",
            scrolled
              ? "hover:bg-foreground/5"
              : "backdrop-blur-sm bg-white/30 hover:bg-white/60",
          )}
        >
          {children}
        </Link>
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={8}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    let rafId = 0;
    const SCROLL_THRESHOLD = 80;

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > SCROLL_THRESHOLD);
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <TooltipProvider delayDuration={200}>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-colors duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-foreground/10 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.1)]"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-3 sm:py-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className={cn(
              "grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-colors cursor-pointer",
              "text-foreground",
              scrolled
                ? "hover:bg-foreground/5"
                : "backdrop-blur-sm hover:bg-white/60 text-white",
            )}
          >
            <Equal size={28} className="sm:hidden" strokeWidth={2} />
            <Equal size={36} className="hidden sm:block" strokeWidth={2} />
          </button>

          <Link href="/" aria-label="Home" className="flex items-center" onClick={handleLogoClick}>
            <span
              className={cn(
                "grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border transition-colors",
                "border-foreground/25",
                !scrolled &&
                  "backdrop-blur-sm rounded-full border-white/40 p-2",
              )}
            >
              <Image
                src="/logo.svg"
                alt="Logo"
                width={32}
                height={32}
                priority
                style={{ width: "auto", height: "auto" }}
              />
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-2.5 sm:gap-3">
            <IconButton label="Call us" scrolled={scrolled}>
              <Phone size={16} strokeWidth={2} />
            </IconButton>
            <IconButton label="Email us" scrolled={scrolled}>
              <Mail size={16} strokeWidth={2} />
            </IconButton>
            <IconButton label="Locations" scrolled={scrolled}>
              <MapPin size={16} strokeWidth={2} />
            </IconButton>
            <IconButton label="Account" scrolled={scrolled}>
              <User size={16} strokeWidth={2} />
            </IconButton>
          </div>
        </nav>
      </header>

      <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </TooltipProvider>
  );
}
