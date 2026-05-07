import { notFound } from "next/navigation";

import { getBodyTypes, getBodyTypeBySlug } from "@/app/lib/api/body-types";
import type { BodyTypeDetail } from "@/app/lib/api/body-types";
import type { BodyTypePageData } from "@/app/lib/data/body-types";
import { buildGenericHighlights, buildGenericShowcaseModels } from "@/app/lib/data/body-types";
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

function toHeroData(b: BodyTypeDetail): BodyTypePageData {
  const highlights =
    b.highlights.length >= 3
      ? (b.highlights.slice(0, 3) as [{ title: string; body: string }, { title: string; body: string }, { title: string; body: string }])
      : buildGenericHighlights(b.name);

  const showcase =
    b.rentalShowcase.length >= 3
      ? (b.rentalShowcase.slice(0, 3) as [{ name: string; description: string }, { name: string; description: string }, { name: string; description: string }])
      : buildGenericShowcaseModels(b.name);

  return {
    slug: b.slug,
    name: b.name,
    iconSrc: b.iconSrc,
    heroTagline: b.hero.tagline,
    heroDescription: b.hero.description,
    about: b.about,
    highlights,
    experience: b.experience,
    showcaseModels: showcase,
  };
}

export default async function BodyTypePage({ params }: BodyPageProps) {
  const { slug } = await params;

  let bodyType: BodyTypeDetail | undefined;
  try {
    bodyType = await getBodyTypeBySlug(slug);
  } catch {
    notFound();
  }

  if (!bodyType) notFound();

  return (
    <main>
      {/* 1. Hero */}
      <BodyHero bodyType={toHeroData(bodyType)} />

      {/* 2. Car listing grid — no vehicle API yet */}
      <BrandCarListing brandName={bodyType.name} cars={[]} />

      {/* 3. About — "Drive a/an {name}" */}
      <AboutCarBrand
        name={bodyType.name}
        tagline={bodyType.about.tagline}
        description={bodyType.about.description}
        description2={bodyType.about.description2}
        stats={[
          { value: bodyType.stats.price, prefix: "$", suffix: "/day", label: "Starting from" },
          { value: bodyType.stats.modelAvailable, label: "Models available" },
          { value: bodyType.stats.totalSeat, label: "Seats up to" },
          { value: bodyType.stats.support, label: "Roadside support" },
        ]}
      />

      {/* 4. Feature highlights */}
      <BrandHighlights name={bodyType.name} highlights={bodyType.highlights} />

      {/* 5. Experience */}
      <BrandExperienceSection experience={bodyType.experience} />

      {/* 6. Top rental models showcase */}
      <RentalShowcase name={bodyType.name} models={bodyType.rentalShowcase} />
    </main>
  );
}
