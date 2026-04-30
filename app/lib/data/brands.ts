// app/lib/data/brands.ts

export type BrandCarCard = {
  id: string;
  name: string;
  image: { url: string; alt: string };
  pricePerDay: number;
  transmission: "Automatic" | "Manual";
  seats: number;
  category: string;
};

export type BrandPageData = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logoSrc: string;
  heroImage: { url: string; alt: string };
  cars: BrandCarCard[];
};

export const BRAND_PAGE_DATA: Record<string, BrandPageData> = {
  toyota: {
    slug: "toyota",
    name: "Toyota",
    tagline: "Let's Go Places",
    description:
      "From reliable sedans to rugged SUVs, Toyota's lineup covers every road and every budget. Pick up your Toyota rental and drive with confidence.",
    logoSrc:
      "https://images.unsplash.com/photo-1625231338041-44f62d0bdf2a?auto=format&fit=crop&w=200&q=80",
    heroImage: {
      url: "https://images.unsplash.com/photo-1625231338041-44f62d0bdf2a?auto=format&fit=crop&w=2000&q=80",
      alt: "Toyota vehicles on the open road",
    },
    cars: [
      {
        id: "toyota-camry",
        name: "Toyota Camry",
        image: {
          url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
          alt: "Toyota Camry",
        },
        pricePerDay: 89,
        transmission: "Automatic",
        seats: 5,
        category: "Sedan",
      },
      {
        id: "toyota-rav4",
        name: "Toyota RAV4",
        image: {
          url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80",
          alt: "Toyota RAV4",
        },
        pricePerDay: 109,
        transmission: "Automatic",
        seats: 5,
        category: "SUV",
      },
      {
        id: "toyota-hilux",
        name: "Toyota HiLux",
        image: {
          url: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=80",
          alt: "Toyota HiLux",
        },
        pricePerDay: 129,
        transmission: "Manual",
        seats: 5,
        category: "Ute",
      },
    ],
  },
  bmw: {
    slug: "bmw",
    name: "BMW",
    tagline: "The Ultimate Driving Machine",
    description:
      "Experience precision engineering and luxury performance. Our BMW fleet brings you the thrill of driving in pure style.",
    logoSrc:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=200&q=80",
    heroImage: {
      url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2000&q=80",
      alt: "BMW on a winding mountain road",
    },
    cars: [
      {
        id: "bmw-3-series",
        name: "BMW 3 Series",
        image: {
          url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
          alt: "BMW 3 Series",
        },
        pricePerDay: 149,
        transmission: "Automatic",
        seats: 5,
        category: "Sedan",
      },
      {
        id: "bmw-x5",
        name: "BMW X5",
        image: {
          url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
          alt: "BMW X5",
        },
        pricePerDay: 199,
        transmission: "Automatic",
        seats: 5,
        category: "SUV",
      },
    ],
  },
};

/** All slugs with mock data — used in generateStaticParams */
export const BRAND_SLUGS = Object.keys(BRAND_PAGE_DATA);
