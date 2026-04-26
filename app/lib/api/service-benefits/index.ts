import { apiRequest } from "../client";
import { ApiError } from "../errors";
import type { ServiceBenefitsApiResponse, ServiceBenefitsData } from "./types";

export type { ServiceBenefitsData } from "./types";

export async function getServiceBenefits(): Promise<ServiceBenefitsData> {
  const res = await apiRequest<ServiceBenefitsApiResponse>("/frontend/service-benefits", { method: "GET" });

  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from service-benefits API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load service benefits", {
      status: 400,
      body: { message: res.message },
    });
  }

  const { section, items } = res.data;

  return {
    heading: section.heading,
    subtitle: section.subtitle,
    items: items
      .filter((item) => item.is_active !== false && item.is_active !== 0)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        iconUrl: item.icon_url,
      })),
  };
}
