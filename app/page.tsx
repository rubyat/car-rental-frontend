import Hero from "./components/home/Hero";
import BookingBar from "./components/home/BookingBar";
import RentByBrand from "./components/home/RentByBrand";
import RentByBody from "./components/home/RentByBody";
import CarCollection from "./components/home/car-collection";
import HowItWorks from "./components/home/how-it-works";
import ServiceBenefits from "./components/home/service-benefits";

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <BookingBar />
      <RentByBrand />
      <RentByBody />
      <CarCollection />
      <HowItWorks />
      <ServiceBenefits />
    </main>
  );
}
