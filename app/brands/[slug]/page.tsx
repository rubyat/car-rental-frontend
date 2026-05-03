import { notFound } from "next/navigation";

import { getBrands } from "@/app/lib/api/brands";
import {
  GENERIC_HIGHLIGHTS,
  buildGenericExperience,
  buildGenericRentalShowcase,
  type BrandCarCard,
} from "@/app/lib/data/brands";
import { cars as globalCars } from "@/app/lib/data";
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

function globalCarsToBrandCards(slug: string): BrandCarCard[] {
  return globalCars.map((car, i) => ({
    id: `${slug}-global-${i}`,
    name: car.name,
    image: { url: car.image, alt: car.name },
    pricePerDay: parseFloat(car.price),
    transmission: car.transmission.toLowerCase().startsWith("auto")
      ? "Automatic"
      : "Manual",
    seats: parseInt(car.seats) || 4,
    category: car.category,
    mileage: car.mileage,
    fuel: car.fuel,
  }));
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;

  let brand: { name: string; logoSrc: string } | null = null;
  try {
    const brands = await getBrands();
    const found = brands.find((b) => b.slug === slug);
    if (found) brand = { name: found.name, logoSrc: found.logoSrc };
  } catch {
    // API unreachable
  }

  if (!brand) notFound();

  const { name, logoSrc } = brand;

  const hero = {
    slug,
    name,
    heroTagline: "Explore the Fleet",
    heroDescription: `Discover our handpicked ${name} vehicles — each one inspected, insured, and ready for your next journey.`,
    logoSrc,
    heroImage: { url: logoSrc, alt: `${name} vehicles` },
    about: { tagline: "", description: "" },
    highlights: GENERIC_HIGHLIGHTS,
    experience: buildGenericExperience(name),
    cars: [],
  };

  return (
    <main>
      {/* 1. Hero */}
      <BrandHero brand={hero} />

      {/* 6. Car listing grid */}
      <BrandCarListing brandName={name} cars={globalCarsToBrandCards(slug)} />

      {/* 2. About — "Drive a {name}" */}
      <AboutCarBrand
        name={name}
        tagline="Quality you can count on"
        description={`${name} has built a reputation for quality, performance, and dependability. Our rental fleet represents the very best of the brand — carefully selected to give you an outstanding experience behind the wheel.`}
        description2={`Whether you're planning a city drive, a weekend escape, or a cross-country road trip, every ${name} in our collection comes fully insured and ready to go. Browse the models below and book in minutes.`}
      />

      {/* 3. Feature highlights */}
      <BrandHighlights name={name} highlights={GENERIC_HIGHLIGHTS} />

      {/* 4. Experience — "Live the {name} dream" */}
      <BrandExperienceSection experience={buildGenericExperience(name)} />

      {/* 5. Top rental models showcase */}
      <RentalShowcase name={name} models={buildGenericRentalShowcase(name)} />
    </main>
  );
}
