export type ExploreAreaSectionDto = {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export type ExploreAreaCardDto = {
  id: number;
  title: string;
  slug: string;
  image: string;
  image_url: string;
  description: string;
  date: string;
  date_formatted: string;
  is_active: boolean | number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type ExploreAreaApiResponse = {
  success: boolean;
  message: string;
  data: {
    section: ExploreAreaSectionDto;
    cards: ExploreAreaCardDto[];
  };
};

export type ExploreAreaCard = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
};

export type ExploreAreaData = {
  heading: string;
  subtitle: string;
  cards: ExploreAreaCard[];
};
