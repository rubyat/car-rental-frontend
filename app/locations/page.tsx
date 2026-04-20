import Hero from "../components/locations/hero";
import { BRISBANE_CONTENT } from "../components/locations/brisbane-content";

export default function Locations() {
  return (
    <main className="bg-white">
      <Hero content={BRISBANE_CONTENT} />
    </main>
  );
}
