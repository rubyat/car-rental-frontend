"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex-1 flex items-center justify-center bg-white px-6 py-24">
      <div className="max-w-lg w-full text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-tertiary mb-8">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-7 h-7 text-foreground/60"
            aria-hidden
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 className="text-[28px] sm:text-[34px] font-bold text-foreground tracking-tight mb-3">
          Something went wrong
        </h1>
        <p className="text-[15px] text-foreground/60 leading-relaxed mb-8">
          We ran into an unexpected issue loading this page. Our team has been
          notified. Please try again or return to the home page.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="w-full sm:w-auto rounded-full bg-secondary px-7 py-3 text-[14px] font-medium text-white hover:opacity-85 transition-opacity cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto rounded-full border border-foreground/15 bg-white px-7 py-3 text-[14px] font-medium text-foreground hover:bg-tertiary transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
