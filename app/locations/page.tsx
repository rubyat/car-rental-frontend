
import AirportPickup from "../components/locations/airport-pickup";
import BrowseCar from "../components/locations/browse-car";
import { BRISBANE_CONTENT } from "../components/locations/hero/brisbane-content";
import Hero from "../components/locations/hero/hero";
import HireCar from "../components/locations/hire-car";
import HowItWorks from "../components/locations/how-it-works";
import RentalCars from "../components/locations/rental-cars";
import ThingsToDo from "../components/locations/things-to-do";
import WhyHireCar from "../components/locations/why-hire-car";


export default function Locations() {
  return (
    <main className="bg-white">
      <Hero content={BRISBANE_CONTENT} />
      <RentalCars />
      <HireCar />
      <HowItWorks />
      <ThingsToDo />
      <AirportPickup />
      <BrowseCar />
      <WhyHireCar />
    </main>
  );
}
