export type HowItWorksSectionDto = {
  id: number;
  heading: string;
  subtitle: string;
  main_image: string;
  main_image_url: string;
  created_at: string;
  updated_at: string;
};

export type HowItWorksStepDto = {
  id: number;
  title: string;
  slug: string;
  icon: string;
  icon_url: string;
  description: string;
  is_active: boolean | number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type HowItWorksApiResponse = {
  success: boolean;
  message: string;
  data: {
    section: HowItWorksSectionDto;
    steps: HowItWorksStepDto[];
  };
};

export type HowItWorksData = {
  heading: string;
  subtitle: string;
  mainImageUrl: string;
  steps: Array<{
    id: number;
    number: string;
    title: string;
    description: string;
    iconUrl: string;
  }>;
};
