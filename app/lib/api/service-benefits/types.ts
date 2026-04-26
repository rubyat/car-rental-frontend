export type ServiceBenefitsSectionDto = {
  id: number;
  heading: string;
  subtitle: string;
  created_at: string;
  updated_at: string;
};

export type ServiceBenefitItemDto = {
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

export type ServiceBenefitsApiResponse = {
  success: boolean;
  message: string;
  data: {
    section: ServiceBenefitsSectionDto;
    items: ServiceBenefitItemDto[];
  };
};

export type ServiceBenefitsData = {
  heading: string;
  subtitle: string;
  items: Array<{
    id: number;
    title: string;
    description: string;
    iconUrl: string;
  }>;
};
