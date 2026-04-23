export type BlogTileSize = "featured" | "tall" | "wide" | "standard";

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  href: string;
  size: BlogTileSize;
};

export const BLOG_COPY = {
  headingId: "blog-heading",
  eyebrow: "Latest updates",
  title: "From our blog",
  description:
    "Stories, guides and travel inspiration from the team — picked to help you get more out of every drive.",
  allCta: "Read all articles",
} as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "rental-business",
    title: "Building a rental business that scales beyond the weekend",
    excerpt:
      "From fleet utilisation to pricing windows, the operational habits that separate a hobby fleet from a dependable rental brand.",
    date: "May 20, 2026",
    readTime: "6 min read",
    category: "Business",
    image:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1600&q=80",
    href: "#",
    size: "featured",
  },
  {
    id: "road-trip-essentials",
    title: "Twelve essentials we pack for every long drive",
    excerpt:
      "The small kit that keeps a rental feeling like a favourite car — chargers, snacks and the one tool nobody remembers.",
    date: "May 14, 2026",
    readTime: "4 min read",
    category: "Travel",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
    href: "#",
    size: "tall",
  },
  {
    id: "city-driving",
    title: "City driving, without the stress",
    excerpt: "Parking, permits and the routes locals actually use.",
    date: "May 8, 2026",
    readTime: "3 min read",
    category: "Guides",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
    href: "#",
    size: "standard",
  },
  {
    id: "ev-switch",
    title: "Thinking about an EV rental? Read this first.",
    excerpt:
      "Range anxiety is overblown — planning matters more than battery size. Here's the playbook we give first-time drivers.",
    date: "May 2, 2026",
    readTime: "5 min read",
    category: "Electric",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80",
    href: "#",
    size: "wide",
  },
  {
    id: "weekend-picks",
    title: "Five weekend cars for under $120 a day",
    excerpt: "Fun, practical and available this Friday.",
    date: "April 26, 2026",
    readTime: "3 min read",
    category: "Picks",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
    href: "#",
    size: "standard",
  },
];
