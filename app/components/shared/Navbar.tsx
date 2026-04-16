"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Equal, Phone, Mail, MapPin, User } from "lucide-react";

import NavDrawer from "./NavDrawer";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

function IconButton({
  children,
  label,
  href = "#",
}: {
  children: React.ReactNode;
  label: string;
  href?: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={href}
          aria-label={label}
          className="grid place-items-center w-10 h-10 rounded-full border border-white/30 text-white/90 hover:bg-white/10 transition-colors"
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

  return (
    <TooltipProvider delayDuration={200}>
      <header className="absolute top-0 left-0 right-0 z-20">
        <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-5 flex items-center justify-between">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className="grid place-items-center w-12 h-12 sm:w-16 sm:h-16 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Equal size={32} className="sm:hidden" strokeWidth={2} />
            <Equal size={40} className="hidden sm:block" strokeWidth={2} />
          </button>

          <Link
            href="/"
            aria-label="Home"
            className="flex items-center"
          >
            <span className="grid place-items-center w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-white/30">
              <Image
                src="/logo.svg"
                alt="Logo"
                width={36}
                height={36}
                priority
                style={{ width: "auto", height: "auto" }}
              />
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-2.5 sm:gap-3">
            <IconButton label="Call us">
              <Phone size={16} strokeWidth={2} />
            </IconButton>
            <IconButton label="Email us">
              <Mail size={16} strokeWidth={2} />
            </IconButton>
            <IconButton label="Locations">
              <MapPin size={16} strokeWidth={2} />
            </IconButton>
            <IconButton label="Account">
              <User size={16} strokeWidth={2} />
            </IconButton>
          </div>
        </nav>
      </header>

      <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </TooltipProvider>
  );
}
