import Hero from "./components/home/Hero";
import BookingBar from "./components/home/BookingBar";
import { getHomePage } from "./lib/api/home-page";
import RentByBrand from "./components/home/RentByBrand";
import RentByBody from "./components/home/RentByBody";
import CarCollection from "./components/home/car-collection";
import ExploreCar from "./components/home/explore-car";
import HowItWorks from "./components/home/how-it-works";
import ServiceBenefits from "./components/home/service-benefits";
import ExploreLocalArea from "./components/home/explore-local-area";
import PickupService from "./components/home/pickup-service";
import Faq from "./components/home/faq";
import Blog from "./components/home/blog";
import Testimonial from "./components/home/testimonial";

export default async function Home() {
  const homePage = await getHomePage();

  return (
    <>
      <main className="bg-white">
        <Hero title={homePage.heroTitle} imageUrl={homePage.heroImageUrl} />
        <BookingBar />
        <RentByBrand />
        <RentByBody />
        <CarCollection />
        <HowItWorks />
        <ServiceBenefits />
        <ExploreLocalArea />
        <PickupService />
        <ExploreCar />
        <Blog />
        <Testimonial />
        <Faq />
      </main>
    </>
  );
}
