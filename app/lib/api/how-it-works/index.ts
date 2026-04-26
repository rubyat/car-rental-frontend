import { apiRequest } from "../client";
import { ApiError } from "../errors";
import type { HowItWorksApiResponse, HowItWorksData } from "./types";

export type { HowItWorksData } from "./types";

export async function getHowItWorks(): Promise<HowItWorksData> {
  const res = await apiRequest<HowItWorksApiResponse>("/frontend/how-it-works", { method: "GET" });

  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from how-it-works API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load how-it-works content", {
      status: 400,
      body: { message: res.message },
    });
  }

  const { section, steps } = res.data;

  return {
    heading: section.heading,
    subtitle: section.subtitle,
    mainImageUrl: section.main_image_url,
    steps: steps
      .filter((s) => s.is_active !== false && s.is_active !== 0)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((s, i) => ({
        id: s.id,
        number: String(i + 1),
        title: s.title,
        description: s.description,
        iconUrl: s.icon_url,
      })),
  };
}
