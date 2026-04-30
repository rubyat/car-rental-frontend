// app/brands/[slug]/page.tsx

import { BRAND_PAGE_DATA, BRAND_SLUGS } from "@/app/lib/data/brands";
import { BrandHero } from "@/app/components/brands/brand-hero";
import { BrandCarListing } from "@/app/components/brands/brand-car-listing";
import Link from "next/link";

type BrandPageProps = {
  params: { slug: string };
};

export const dynamicParams = false;

/** Required for static export — tells Next.js which slugs to pre-render */
export function generateStaticParams() {
  return BRAND_SLUGS.map((slug) => ({ slug }));
}

export default function BrandPage({ params }: BrandPageProps) {
  const { slug } = params;
  const brand = BRAND_PAGE_DATA[slug];

  if (!brand) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-5 text-center">
        <h1 className="text-[32px] font-bold tracking-tight text-foreground">
          Brand not found
        </h1>
        <p className="mt-3 text-[14px] text-foreground/55">
          We couldn&apos;t find a brand matching &quot;{params.slug}&quot;.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
        >
          Back to home
        </Link>
      </main>
    );
  }

  return (
    <main>
      <BrandHero brand={brand} />
      <BrandCarListing brandName={brand.name} cars={brand.cars} />
    </main>
  );
}
