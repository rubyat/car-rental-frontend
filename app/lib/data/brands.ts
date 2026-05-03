// app/lib/data/brands.ts

export type BrandCarCard = {
  id: string;
  name: string;
  image: { url: string; alt: string };
  pricePerDay: number;
  transmission: "Automatic" | "Manual";
  seats: number;
  category: string;
  mileage?: string;
  fuel?: string;
};

export type BrandAbout = {
  /** Subtitle shown under "Drive a {name}" */
  tagline: string;
  /** First paragraph in the about section */
  description: string;
  /** Optional second paragraph */
  description2?: string;
};

export type BrandHighlight = {
  title: string;
  body: string;
};

export type BrandExperience = {
  /** Heading — e.g. "Live the Toyota dream" */
  heading: string;
  /** Body paragraph */
  description: string;
  image: { url: string; alt: string };
};

export type RentalShowcaseModel = {
  name: string;
  description: string;
};

export type BrandPageData = {
  slug: string;
  name: string;
  /** Short line shown in the hero (e.g. "Let's Go Places") */
  heroTagline: string;
  /** One-liner shown below the brand name in the hero */
  heroDescription: string;
  logoSrc: string;
  heroImage: { url: string; alt: string };
  /** Content for the "Drive a {name}" about section */
  about: BrandAbout;
  /** Three feature highlights shown with the "Rent a {name}" CTA */
  highlights: [BrandHighlight, BrandHighlight, BrandHighlight];
  /** Split image + text experience section */
  experience: BrandExperience;
  cars: BrandCarCard[];
};

export const BRAND_PAGE_DATA: Record<string, BrandPageData> = {
  toyota: {
    slug: "toyota",
    name: "Toyota",
    heroTagline: "Let's Go Places",
    heroDescription:
      "From reliable sedans to rugged SUVs, Toyota's lineup covers every road and every budget. Pick up your rental and drive with confidence.",
    logoSrc:
      "https://images.unsplash.com/photo-1625231338041-44f62d0bdf2a?auto=format&fit=crop&w=200&q=80",
    heroImage: {
      url: "https://images.unsplash.com/photo-1625231338041-44f62d0bdf2a?auto=format&fit=crop&w=2000&q=80",
      alt: "Toyota vehicles on the open road",
    },
    about: {
      tagline: "Japanese engineering at its finest",
      description:
        "In the automotive world, Toyota is known for building cars that last — reliable, efficient, and thoughtfully designed for real life. Rent a Toyota and you get a vehicle that works as hard as you do, whether it's a daily commute or a long-haul adventure.",
      description2:
        "Built on decades of engineering excellence, every Toyota in our fleet is rigorously inspected, fully insured, and ready to deliver a smooth, worry-free journey — whether you're crossing the city or heading off the beaten path.",
    },
    highlights: [
      {
        title: "Legendary reliability",
        body: "Toyota's reputation for building cars that last is the foundation of everything. Our fleet goes through rigorous multi-point inspections before every rental, so you can focus on the journey, not the car.",
      },
      {
        title: "Exceptional fuel efficiency",
        body: "Whether you choose a hybrid or a petrol model, Toyota's advanced powertrains are engineered to stretch every litre — keeping your running costs low and your range impressively long.",
      },
      {
        title: "Versatile range",
        body: "From the city-smart Camry to the trail-ready HiLux, Toyota's diverse lineup puts the right vehicle at your fingertips for every road, terrain, and occasion.",
      },
    ],
    experience: {
      heading: "Live the Toyota dream",
      description:
        "Instead of admiring Toyotas from a distance, why not hop in and experience the reliability for yourself? Whether you have your sights set on a Camry, RAV4, or HiLux, you can rent the Toyota model of your choice and enjoy the confidence that comes with true Japanese engineering on every road.",
      image: {
        url: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
        alt: "Toyota RAV4 on an open road",
      },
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
        mileage: "15 km/l",
        fuel: "Petrol",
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
        mileage: "13 km/l",
        fuel: "Petrol",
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
        mileage: "11 km/l",
        fuel: "Diesel",
      },
    ],
  },

  bmw: {
    slug: "bmw",
    name: "BMW",
    heroTagline: "The Ultimate Driving Machine",
    heroDescription:
      "Experience precision engineering and luxury performance. Our BMW fleet brings you the thrill of driving in pure style.",
    logoSrc:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=200&q=80",
    heroImage: {
      url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2000&q=80",
      alt: "BMW on a winding mountain road",
    },
    about: {
      tagline: "German precision, pure driving pleasure",
      description:
        "In the automotive industry, BMWs are known for their world-beating performance, razor-sharp handling, and driver-focused cockpit design — it's the quintessential performance brand. Rent a BMW and you can expect to turn heads, and possibly blow minds.",
      description2:
        "Every BMW in our collection is a statement of intent — from the sport-tuned suspension to the intuitive iDrive system. Rent one today and discover what it truly means to feel the road beneath you.",
    },
    highlights: [
      {
        title: "Elite performance",
        body: "Thanks to precision-tuned engines and sport-calibrated suspension, every BMW delivers a driving experience at the very top of the performance spectrum — responsive, thrilling, and utterly unforgettable.",
      },
      {
        title: "Incredible sound",
        body: "BMW's inline-six and V8 powerplants produce a rich, visceral soundtrack that few cars in any class can replicate. It's not just driving — it's a full sensory experience every time you turn the key.",
      },
      {
        title: "Driver-focused design",
        body: "The BMW cockpit is engineered entirely around the driver — with intuitive iDrive controls, ergonomic sport seating, and premium materials that make every kilometre feel genuinely special.",
      },
    ],
    experience: {
      heading: "Live the BMW dream",
      description:
        "Instead of watching BMWs disappear into the distance, why not take the wheel yourself? Whether you're drawn to the razor-sharp precision of the 3 Series or the commanding presence of the X5, rent a BMW from our fleet and experience what it truly means to drive the ultimate driving machine.",
      image: {
        url: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1200&q=80",
        alt: "BMW 3 Series on a winding road",
      },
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
        mileage: "14 km/l",
        fuel: "Petrol",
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
        mileage: "12 km/l",
        fuel: "Diesel",
      },
    ],
  },
};

/** All slugs with mock data — used in generateStaticParams */
export const BRAND_SLUGS = Object.keys(BRAND_PAGE_DATA);

/** Generic rental showcase for API brands without mock data */
export function buildGenericRentalShowcase(name: string): [RentalShowcaseModel, RentalShowcaseModel, RentalShowcaseModel] {
  return [
    {
      name: `${name} Sport`,
      description: `One of ${name}'s most exciting offerings, the Sport model is built for drivers who demand performance without compromise. Featuring a tuned suspension, responsive steering, and an engine that rewards spirited driving, it delivers an adrenaline-fuelled experience from the moment you pull away.`,
    },
    {
      name: `${name} SUV`,
      description: `The ${name} SUV combines the practicality families need with the refinement drivers expect. Whether you're loading up for a road trip or navigating city streets, its elevated ride height, spacious cabin, and all-wheel capability make every journey effortless and enjoyable.`,
    },
    {
      name: `${name} Luxury Sedan`,
      description: `At the pinnacle of the ${name} range sits the Luxury Sedan — a car that redefines what it means to travel in comfort. Premium materials, whisper-quiet ride quality, and cutting-edge technology create a cabin that feels less like a car and more like a first-class lounge on wheels.`,
    },
  ];
}

/** Generic experience block for API brands without mock data */
export function buildGenericExperience(name: string): BrandExperience {
  return {
    heading: `Live the ${name} dream`,
    description: `Instead of admiring ${name} vehicles from afar, why not experience them for yourself? Hop in, feel the quality firsthand, and discover why so many drivers choose ${name} for their most memorable journeys — from weekend escapes to cross-country adventures.`,
    image: {
      url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      alt: `${name} vehicle on the road`,
    },
  };
}

/** Generic highlights for API brands without mock data */
export const GENERIC_HIGHLIGHTS: [BrandHighlight, BrandHighlight, BrandHighlight] = [
  {
    title: "Reliable performance",
    body: "Every vehicle in our fleet is carefully selected and thoroughly inspected to meet our strict quality standards, so you can drive with complete confidence from day one.",
  },
  {
    title: "Fully insured & ready",
    body: "All cars come with comprehensive insurance and 24/7 roadside assistance included as standard. Just book online, pick up the keys, and go — no hidden extras.",
  },
  {
    title: "Flexible booking",
    body: "Choose your pick-up location, rental duration, and vehicle type with ease. Our streamlined booking process gets you behind the wheel in just a few minutes.",
  },
];
