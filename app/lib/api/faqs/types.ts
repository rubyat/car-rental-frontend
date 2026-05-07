export type FaqItemDto = {
  id: number;
  title: string;
  description: string;
};

export type FaqsApiResponse = {
  success: boolean;
  data: {
    id: number;
    title: string;
    faqs: FaqItemDto[];
  };
};

export type FaqItem = {
  id: number;
  title: string;
  description: string;
};

export type FaqsData = {
  sectionTitle: string;
  items: FaqItem[];
};
