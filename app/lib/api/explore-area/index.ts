import { apiRequest } from "../client";
import { ApiError } from "../errors";
import type { ExploreAreaApiResponse, ExploreAreaData } from "./types";

export type { ExploreAreaData, ExploreAreaCard } from "./types";

export async function getExploreArea(): Promise<ExploreAreaData> {
  const res = await apiRequest<ExploreAreaApiResponse>("/frontend/explore-area", { method: "GET" });

  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from explore-area API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load explore area content", {
      status: 400,
      body: { message: res.message },
    });
  }

  const { section, cards } = res.data;

  return {
    heading: section.name,
    subtitle: section.description,
    cards: cards
      .filter((c) => c.is_active !== false && c.is_active !== 0)
      .sort((a, b) => a.sort_order - b.sort_order || a.id - b.id)
      .map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        imageUrl: c.image_url,
        date: c.date_formatted,
      })),
  };
}
