export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_COPY = {
  headingId: "faq-heading",
  title: "Frequently\nasked questions",
  sidebar: {
    title: "Do you have more questions?",
    description:
      "End-to-end payments and financial management in a single solution. Meet the right platform to help realize.",
    ctaLabel: "Shoot a Direct Mail",
  },
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "documents",
    question: "What documents do I need to rent a car?",
    answer:
      "Offending belonging promotion an be oh consulted ourselves it. Blessing welcomed ladyship she met humoured sir breeding her.",
  },
  {
    id: "driver",
    question: "Can I rent a car with a driver?",
    answer:
      "Yes, chauffeur service is available on request. Select the driver add-on at checkout and we will pair you with a vetted professional for the duration of your booking.",
  },
  {
    id: "cost",
    question: "How much does it cost to rent a car?",
    answer:
      "Daily rates depend on the vehicle class, pickup location, and rental duration. You will see a transparent quote with taxes and fees before confirming your booking.",
  },
  {
    id: "fuel",
    question: "Is fuel included in the rental price?",
    answer:
      "Fuel is not included. We provide the vehicle with a full tank and ask that you return it full. Any shortfall is charged at the local refuelling rate.",
  },
  {
    id: "advance",
    question: "Can I book a car in advance?",
    answer:
      "Absolutely. You can reserve a vehicle up to twelve months ahead. Early bookings often unlock better rates and guarantee availability during peak seasons.",
  },
];
