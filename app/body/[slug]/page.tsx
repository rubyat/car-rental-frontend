import { notFound } from "next/navigation";

import { getBodyTypes } from "@/app/lib/api/body-types";
import type { BrandCarCard } from "@/app/lib/api/brands/types";
import {
  buildBodyTypePageData,
  buildGenericExperience,
  buildGenericHighlights,
  buildGenericShowcaseModels,
} from "@/app/lib/data/body-types";
import { cars as globalCars } from "@/app/lib/data";
import { BodyHero } from "@/app/components/body/body-hero";
import { AboutCarBrand } from "@/app/components/brands/about-car-brand";
import { BrandHighlights } from "@/app/components/brands/brand-highlights";
import { BrandExperienceSection } from "@/app/components/brands/brand-experience";
import { RentalShowcase } from "@/app/components/brands/rental-showcase";
import { BrandCarListing } from "@/app/components/brands/brand-car-listing";

type BodyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const bodyTypes = await getBodyTypes();
    return bodyTypes.map((b) => ({ slug: b.slug }));
  } catch {
    return [];
  }
}

function globalCarsToBodyCards(slug: string): BrandCarCard[] {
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

export default async function BodyTypePage({ params }: BodyPageProps) {
  const { slug } = await params;

  let bodyType: { name: string; iconSrc: string } | null = null;
  try {
    const bodyTypes = await getBodyTypes();
    const found = bodyTypes.find((b) => b.slug === slug);
    if (found) bodyType = { name: found.name, iconSrc: found.iconSrc };
  } catch {
    // API unreachable
  }

  if (!bodyType) notFound();

  const { name, iconSrc } = bodyType;

  const pageData = buildBodyTypePageData(slug, name, iconSrc);

  return (
    <main>
      {/* 1. Hero */}
      <BodyHero bodyType={pageData} />

      {/* 2. Car listing grid */}
      <BrandCarListing brandName={name} cars={globalCarsToBodyCards(slug)} />

      {/* 3. About — "Drive a/an {name}" */}
      <AboutCarBrand
        name={name}
        tagline={pageData.about.tagline}
        description={pageData.about.description}
        description2={pageData.about.description2}
      />

      {/* 4. Feature highlights */}
      <BrandHighlights name={name} highlights={buildGenericHighlights(name)} />

      {/* 5. Experience — "Live the {name} dream" */}
      <BrandExperienceSection experience={buildGenericExperience(name)} />

      {/* 6. Top rental models showcase */}
      <RentalShowcase name={name} models={buildGenericShowcaseModels(name)} />
    </main>
  );
}
