import { apiRequest } from "../client";
import { ApiError } from "../errors";
import type { BlogApiResponse, BlogPostData } from "./types";

export type { BlogPostData } from "./types";

const TILE_SIZES: BlogPostData["size"][] = [
  "featured",
  "tall",
  "wide",
  "standard",
];

function parseExcerpt(raw: string): string {
  try {
    const parsed = JSON.parse(raw) as { text?: string };
    return parsed.text ?? raw;
  } catch {
    return raw;
  }
}

export async function getBlogs(): Promise<BlogPostData[]> {
  const res = await apiRequest<BlogApiResponse>("/frontend/blogs", {
    method: "GET",
  });

  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from blogs API", {
      status: 502,
      body: null,
    });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load blog posts", {
      status: 400,
      body: { message: res.message },
    });
  }

  return res.data.map((post, index) => ({
    id: String(post.id),
    title: post.title,
    excerpt: parseExcerpt(post.excerpt),
    date: post.formatted_date,
    readTime: post.read_time,
    category: post.category.name,
    categorySlug: post.category.slug,
    image: post.image_url,
    imageAlt: post.image_alt,
    href: `/blogs/${post.slug}`,
    size: TILE_SIZES[index] ?? "standard",
  }));
}
