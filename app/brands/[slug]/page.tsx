import { notFound } from "next/navigation";

import { getBrands, getBrandBySlug } from "@/app/lib/api/brands";
import type { BrandDetail } from "@/app/lib/api/brands";
import { BrandHero } from "@/app/components/brands/brand-hero";
import { AboutCarBrand } from "@/app/components/brands/about-car-brand";
import { BrandHighlights } from "@/app/components/brands/brand-highlights";
import { BrandExperienceSection } from "@/app/components/brands/brand-experience";
import { RentalShowcase } from "@/app/components/brands/rental-showcase";
import { BrandCarListing } from "@/app/components/brands/brand-car-listing";

type BrandPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const brands = await getBrands();
    return brands.map((b) => ({ slug: b.slug }));
  } catch {
    return [];
  }
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;

  let brand: BrandDetail | undefined;
  try {
    brand = await getBrandBySlug(slug);
  } catch {
    notFound();
  }

  if (!brand) notFound();

  return (
    <main>
      {/* 1. Hero */}
      <BrandHero
        brand={{
          name: brand.name,
          logoSrc: brand.logoSrc,
          heroTagline: brand.hero.tagline,
          heroDescription: brand.hero.description,
          heroImage: brand.hero.image,
        }}
      />

      {/* 2. Car listing grid — no vehicle API yet */}
      <BrandCarListing brandName={brand.name} cars={[]} />

      {/* 3. About — "Drive a {name}" */}
      <AboutCarBrand
        name={brand.name}
        tagline={brand.about.tagline}
        description={brand.about.description}
        description2={brand.about.description2}
        stats={[
          { value: brand.stats.price, prefix: "$", suffix: "/day", label: "Starting from" },
          { value: brand.stats.modelAvailable, label: "Models available" },
          { value: brand.stats.totalSeat, label: "Seats up to" },
          { value: brand.stats.support, label: "Roadside support" },
        ]}
      />

      {/* 4. Feature highlights */}
      <BrandHighlights name={brand.name} highlights={brand.highlights} />

      {/* 5. Experience */}
      <BrandExperienceSection experience={brand.experience} />

      {/* 6. Top rental models showcase */}
      <RentalShowcase name={brand.name} models={brand.rentalShowcase} />
    </main>
  );
}
