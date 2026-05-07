import { apiRequest } from "../client";
import { ApiError } from "../errors";
import type { FaqsApiResponse, FaqsData } from "./types";

export type { FaqsData, FaqItem } from "./types";

export async function getFaqs(): Promise<FaqsData> {
  const res = await apiRequest<FaqsApiResponse>("/frontend/faqs", {
    method: "GET",
  });

  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from faqs API", {
      status: 502,
      body: null,
    });
  }
  if (!res.success) {
    throw new ApiError("Could not load FAQs content", {
      status: 400,
      body: null,
    });
  }

  return {
    sectionTitle: res.data.title,
    items: res.data.faqs.map((f) => ({
      id: f.id,
      title: f.title,
      description: f.description,
    })),
  };
}
