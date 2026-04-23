export type TestimonialSource = "google" | "trustpilot" | "facebook";

export type Testimonial = {
  id: string;
  author: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  source: TestimonialSource;
};

export const TESTIMONIAL_COPY = {
  headingId: "testimonials-heading",
  eyebrow: "Loved by drivers",
  title: "What our customers say",
  description:
    "A few kind words from the people who've trusted us with their weekends, road trips and airport runs.",
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "isabella",
    author: "Isabella Turner",
    role: "Project Manager",
    quote:
      "The best service I've received in a long time! The team was incredibly responsive, and their expertise was evident in the final product. There was a small miscommunication initially, but they quickly resolved it. I would definitely work with them again.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2.5&w=160&h=160&q=80",
    source: "google",
  },
  {
    id: "marcus",
    author: "Marcus Hale",
    role: "Creative Director",
    quote:
      "Pickup was painless, the car was immaculate, and the handover took all of two minutes. This is how car rental should feel — quiet, confident, and completely unbothered.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2.5&w=160&h=160&q=80",
    source: "google",
  },
  {
    id: "priya",
    author: "Priya Desai",
    role: "Founder, Morrow Studio",
    quote:
      "I booked late the night before a client trip and they had the exact model waiting at 7am. Small thing, huge difference — the whole week ran smoother because of it.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2.5&w=160&h=160&q=80",
    source: "trustpilot",
  },
  {
    id: "jonas",
    author: "Jonas Weber",
    role: "Wedding Photographer",
    quote:
      "They delivered the car to the venue, waited out the ceremony, and handed me the keys the moment I needed them. Consider me a lifer.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=facearea&facepad=2.5&w=160&h=160&q=80",
    source: "google",
  },
  {
    id: "amelia",
    author: "Amelia Chen",
    role: "Travel Writer",
    quote:
      "Clear pricing, no surprise fees, and a fleet that actually looks like the photos. I've rented in twelve countries this year — this was the easiest handover of them all.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=facearea&facepad=2.5&w=160&h=160&q=80",
    source: "google",
  },
  {
    id: "daniel",
    author: "Daniel Okafor",
    role: "Operations Lead",
    quote:
      "We use them for every out-of-town client visit now. The reservation system is fast, the team is polite, and the cars feel new. Nothing to fault.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2.5&w=160&h=160&q=80",
    source: "facebook",
  },
];
