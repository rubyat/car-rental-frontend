import Hero from "./components/home/Hero";
import BookingBar from "./components/home/BookingBar";
import { getHomePage } from "./lib/api/home-page";
import { getBlogs } from "./lib/api/blog";
import { getFaqs } from "./lib/api/faqs";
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
import type { BlogPostData } from "./lib/api/blog";
import type { FaqsData } from "./lib/api/faqs";

const FALLBACK_HOME_PAGE: HomePageData = {
  heroTitle: "Drive Your Journey",
  heroImageUrl: "/hero-fallback.jpg",
};

const FALLBACK_BLOGS: BlogPostData[] = [];

const FALLBACK_FAQS: FaqsData = {
  sectionTitle: "Frequently asked questions",
  items: [],
};

export default async function Home() {
  const [homePageResult, blogsResult, faqsResult] =
    await Promise.allSettled([getHomePage(), getBlogs(), getFaqs()]);

  const homePage =
    homePageResult.status === "fulfilled"
      ? homePageResult.value
      : FALLBACK_HOME_PAGE;
  const blogs =
    blogsResult.status === "fulfilled" ? blogsResult.value : FALLBACK_BLOGS;
  const faqs =
    faqsResult.status === "fulfilled" ? faqsResult.value : FALLBACK_FAQS;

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
        <Blog posts={blogs} />
        <Testimonial />
        <Faq sectionTitle={faqs.sectionTitle} items={faqs.items} />
      </main>
    </>
  );
}
