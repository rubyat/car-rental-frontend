/** Raw DTO returned by GET /home_page/:id (response is the object directly, no wrapper) */
export type HomePageApiResponse = {
  id: number;
  hero_title: string;
  hero_description: string;
  hero_image: string;
  created_at?: string;
  updated_at?: string;
};

/** Clean shape consumed by components */
export type HomePageData = {
  heroTitle: string;
  heroImageUrl: string;
};
