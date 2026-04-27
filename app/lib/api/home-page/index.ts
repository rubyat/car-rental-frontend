import { apiRequest } from "../client";
import { ApiError } from "../errors";
import { storageImageUrl } from "../image-url";
import type { HomePageApiResponse, HomePageData } from "./types";

export type { HomePageData } from "./types";

export async function getHomePage(id: number = 1): Promise<HomePageData> {
  const res = await apiRequest<HomePageApiResponse>(`/home_page/${id}`, {
    method: "GET",
  });

  if (!res || typeof res !== "object" || !res.hero_title) {
    throw new ApiError("Unexpected response from home-page API", {
      status: 502,
      body: null,
    });
  }

  return {
    heroTitle: res.hero_title,
    heroImageUrl: storageImageUrl(res.hero_image),
  };
}
