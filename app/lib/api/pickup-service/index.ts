import { apiRequest } from "../client";
import { ApiError } from "../errors";
import { storageImageUrl } from "../image-url";
import type {
  PickupServiceApiResponse,
  PickupServiceData,
} from "./types";

export type {
  PickupServiceData,
  PickupServiceSlideData,
  PickupServiceFeatureData,
} from "./types";

export async function getPickupService(): Promise<PickupServiceData> {
  const res = await apiRequest<PickupServiceApiResponse>(
    "/frontend/pickup-service",
    { method: "GET", cache: "no-store" },
  );

  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from pickup-service API", {
      status: 502,
      body: null,
    });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load pickup service content", {
      status: 400,
      body: { message: res.message },
    });
  }

  return {
    slides: res.data.slides
      .filter((s) => s.image.url !== null)
      .map((s) => ({
        id: s.id,
        date: s.date,
        title: s.title,
        description: s.description,
        image: {
          url: storageImageUrl(s.image.url),
          alt: s.image.alt,
        },
      })),
    features: res.data.features.map((f) => ({
      id: f.id,
      title: f.title,
      description: f.description,
    })),
  };
}
