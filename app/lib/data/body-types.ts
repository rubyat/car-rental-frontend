// app/lib/data/body-types.ts

export type BodyTypeHighlight = {
  title: string;
  body: string;
};

export type BodyTypeExperience = {
  heading: string;
  description: string;
  image: { url: string; alt: string };
};

export type BodyTypeShowcaseModel = {
  name: string;
  description: string;
};

export type BodyTypePageData = {
  slug: string;
  name: string;
  /** Short tag shown in the hero eyebrow pill */
  heroTagline: string;
  /** Sentence shown below the H1 in the hero */
  heroDescription: string;
  iconSrc: string;
  about: {
    tagline: string;
    description: string;
    description2?: string;
  };
  highlights: [BodyTypeHighlight, BodyTypeHighlight, BodyTypeHighlight];
  experience: BodyTypeExperience;
  showcaseModels: [BodyTypeShowcaseModel, BodyTypeShowcaseModel, BodyTypeShowcaseModel];
};

/** Returns "an" for vowel-starting names (SUV → "an SUV"), "a" otherwise */
export function article(name: string): "a" | "an" {
  return /^[aeiou]/i.test(name) ? "an" : "a";
}

export function buildGenericHighlights(
  name: string,
): [BodyTypeHighlight, BodyTypeHighlight, BodyTypeHighlight] {
  return [
    {
      title: "Built for the road ahead",
      body: `The ${name} is engineered to handle whatever the road throws at you — from smooth highways to challenging terrain. Every model in our fleet is thoroughly inspected so you arrive safely and in comfort.`,
    },
    {
      title: "Space and versatility",
      body: `${name}s are renowned for their practical cabin layouts and generous storage. Whether you're travelling solo, with family, or hauling gear, you'll find the room you need without compromise.`,
    },
    {
      title: "Modern technology inside",
      body: `Today's ${name} models come packed with the latest safety systems, connectivity, and driver-assistance technology — making every journey smoother, smarter, and more enjoyable.`,
    },
  ];
}

export function buildGenericExperience(name: string): BodyTypeExperience {
  const art = article(name);
  return {
    heading: `Live the ${name} dream`,
    description: `Instead of admiring ${name}s from the roadside, why not take the wheel yourself? Whether you need the space, the style, or the sheer capability, renting ${art} ${name} puts it all within reach — for a day, a weekend, or as long as you need.`,
    image: {
      url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      alt: `${name} on the open road`,
    },
  };
}

export function buildGenericShowcaseModels(
  name: string,
): [BodyTypeShowcaseModel, BodyTypeShowcaseModel, BodyTypeShowcaseModel] {
  return [
    {
      name: `${name} Sport`,
      description: `The Sport variant brings performance-tuned dynamics and striking styling to the ${name} segment. With responsive handling and an eager powertrain, it's the choice for drivers who want to make every journey feel like an event.`,
    },
    {
      name: `${name} Premium`,
      description: `Step into the Premium and you'll discover a cabin wrapped in refinement — high-quality materials, an intuitive infotainment system, and advanced driver-assistance features that deliver a genuinely first-class experience.`,
    },
    {
      name: `${name} Adventure`,
      description: `When the road runs out, the ${name} Adventure carries on. Built with enhanced ground clearance, all-terrain capability, and rugged styling, it's equally at home on a mountain track as on the morning commute.`,
    },
  ];
}

export function buildBodyTypePageData(
  slug: string,
  name: string,
  iconSrc: string,
): BodyTypePageData {
  const art = article(name);
  return {
    slug,
    name,
    heroTagline: `${name} Rentals`,
    heroDescription: `Discover our handpicked ${name} fleet — every vehicle inspected, insured, and ready for your next journey.`,
    iconSrc,
    about: {
      tagline: "Comfort, capability, and confidence",
      description: `The ${name} has earned its reputation as one of the most versatile vehicle categories on the road. Whether you're seeking practicality, performance, or pure comfort, our ${name} rental fleet delivers an outstanding experience behind the wheel.`,
      description2: `Every ${name} in our collection comes fully insured and rigorously maintained. From city driving to open-road adventures, you'll find ${art} ${name} that fits your needs perfectly — and book it in minutes.`,
    },
    highlights: buildGenericHighlights(name),
    experience: buildGenericExperience(name),
    showcaseModels: buildGenericShowcaseModels(name),
  };
}
