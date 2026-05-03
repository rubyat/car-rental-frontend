/** Raw shapes returned by GET /frontend/blogs */

export type BlogCategoryDto = {
  name: string;
  slug: string;
};

export type BlogPostDto = {
  id: number;
  title: string;
  slug: string;
  image_url: string;
  image_alt: string;
  excerpt: string;
  read_time: string;
  formatted_date: string;
  category: BlogCategoryDto;
};

export type BlogApiResponse = {
  success: boolean;
  message?: string;
  data: BlogPostDto[];
};

/** Clean shape consumed by components */
export type BlogPostData = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  categorySlug: string;
  image: string;
  imageAlt: string;
  href: string;
  size: "featured" | "tall" | "wide" | "standard";
};
