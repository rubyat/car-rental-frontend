import { notFound } from "next/navigation";
import AirportPickup from "../../components/locations/airport-pickup";
import BrowseCar from "../../components/locations/browse-car";
import Hero from "../../components/locations/hero/hero";
import type { LocationHeroContent } from "../../components/locations/hero/brisbane-content";
import HireCar from "../../components/locations/hire-car";
import HowItWorks from "../../components/locations/how-it-works";
import RentalCars from "../../components/locations/rental-cars";
import ThingsToDo from "../../components/locations/things-to-do";
import WhyHireCar from "../../components/locations/why-hire-car";
import { getLocationBySlug } from "../../lib/api/locations";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;

  let location;
  try {
    location = await getLocationBySlug(slug);
  } catch {
    notFound();
  }

  const heroContent: LocationHeroContent = {
    eyebrow: location.hero.eyebrow,
    headline: location.hero.headline,
    subheading: location.hero.subheading,
    breadcrumb: location.hero.breadcrumb,
    stats: location.hero.stats,
    quickPicks: location.hero.quickPicks,
    pins: location.hero.pins,
  };

  return (
    <main className="bg-white">
      <Hero content={heroContent} />
      <RentalCars />
      <HireCar about={location.about} />
      <HowItWorks howItWorks={location.howItWorks} />
      <ThingsToDo things={location.things} />
      <AirportPickup airport={location.airport} />
      <BrowseCar browse={location.browse} />
      <WhyHireCar why={location.why} />
    </main>
  );
}
