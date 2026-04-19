import Hero from "./components/home/Hero";
import BookingBar from "./components/home/BookingBar";
import RentByBrand from "./components/home/RentByBrand";
import RentByBody from "./components/home/RentByBody";
import CarCollection from "./components/home/car-collection";
import HowItWorks from "./components/home/how-it-works";
import ServiceBenefits from "./components/home/service-benefits";
import ExploreLocalArea from "./components/home/explore-local-area";
import PickupService from "./components/home/pickup-service";


export default function Home() {
  return (
    <>
      <main className="bg-white">
        <Hero />
        <BookingBar />
        <RentByBrand />
        <RentByBody />
        <CarCollection />
        <HowItWorks />
        <ServiceBenefits />
        <ExploreLocalArea />
        <PickupService />
      </main>
    </>
  );
}
