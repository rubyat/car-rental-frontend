import { apiRequest } from "../client";
import { ApiError } from "../errors";
import { mapLocationToListItem, mapLocationDetailToUi } from "./map";
import type {
  LocationDto,
  LocationListItem,
  LocationsApiResponse,
  LocationDetailApiResponse,
  LocationDetail,
} from "./types";

export type {
  LocationDto,
  LocationListItem,
  LocationsApiResponse,
  LocationDetail,
  LocationAbout,
  LocationHowItWorks,
  LocationThings,
  LocationAirport,
  LocationBrowse,
  LocationWhy,
  LocationHeroContent,
} from "./types";

function isInactive(l: LocationDto): boolean {
  return l.status === false;
}

export async function getLocations(): Promise<LocationListItem[]> {
  const res = await apiRequest<LocationsApiResponse>("/frontend/locations", { method: "GET" });
  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from locations API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load locations", {
      status: 400,
      body: { message: res.message },
    });
  }
  const rows = res.data?.data;
  if (!Array.isArray(rows)) {
    throw new ApiError("Locations list was missing from the response", { status: 502, body: null });
  }
  return rows
    .filter((l) => !isInactive(l))
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name))
    .map(mapLocationToListItem);
}

export async function getLocationBySlug(slug: string): Promise<LocationDetail> {
  const res = await apiRequest<LocationDetailApiResponse>(`/frontend/locations/${slug}`, { method: "GET" });
  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from location detail API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Location not found", { status: 404, body: { message: res.message } });
  }
  return mapLocationDetailToUi(res.data);
}
