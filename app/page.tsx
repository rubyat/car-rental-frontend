import Hero from "./components/home/Hero";
import BookingBar from "./components/home/BookingBar";
import { getHomePage } from "./lib/api/home-page";
import { getPickupService } from "./lib/api/pickup-service";
import { getBlogs } from "./lib/api/blog";
import RentByBrand from "./components/home/RentByBrand";
import RentByBody from "./components/home/RentByBody";
import CarCollection from "./components/home/car-collection";
import ExploreCar from "./components/home/explore-car";
import HowItWorks from "./components/home/how-it-works";
import ServiceBenefits from "./components/home/service-benefits";
import ExploreLocalArea from "./components/home/explore-local-area";
import PickupService from "./components/home/pickup-service";
import Faq from "./components/home/faq";

import Testimonial from "./components/home/testimonial";
import Blog from "./components/home/blog";
import type { HomePageData } from "./lib/api/home-page";
import type { PickupServiceData } from "./lib/api/pickup-service";
import type { BlogPostData } from "./lib/api/blog";

const FALLBACK_HOME_PAGE: HomePageData = {
  heroTitle: "Drive Your Journey",
  heroImageUrl: "/hero-fallback.jpg",
};

const FALLBACK_PICKUP_SERVICE: PickupServiceData = {
  slides: [],
  features: [],
};

const FALLBACK_BLOGS: BlogPostData[] = [];

export default async function Home() {
  const [homePageResult, pickupServiceResult, blogsResult] =
    await Promise.allSettled([getHomePage(), getPickupService(), getBlogs()]);

  const homePage =
    homePageResult.status === "fulfilled"
      ? homePageResult.value
      : FALLBACK_HOME_PAGE;
  const pickupService =
    pickupServiceResult.status === "fulfilled"
      ? pickupServiceResult.value
      : FALLBACK_PICKUP_SERVICE;
  const blogs =
    blogsResult.status === "fulfilled" ? blogsResult.value : FALLBACK_BLOGS;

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
        <PickupService
          slides={pickupService.slides}
          features={pickupService.features}
        />
        <ExploreCar />
        <Blog posts={blogs} />
        <Testimonial />
        <Faq />
      </main>
    </>
  );
}
