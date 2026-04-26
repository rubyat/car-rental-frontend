import { apiRequest } from "../client";
import { ApiError } from "../errors";
import { mapBodyTypeToListItem } from "./map";
import type { BodyTypeDto, BodyTypeListItem, BodyTypesApiResponse } from "./types";

export type { BodyTypeDto, BodyTypeListItem, BodyTypesApiResponse } from "./types";

function isInactive(b: BodyTypeDto): boolean {
  const v = b.is_active;
  return v === false || v === 0;
}

/**
 * Fetches body types for the “Rent by body type” section.
 */
export async function getBodyTypes(): Promise<BodyTypeListItem[]> {
  const res = await apiRequest<BodyTypesApiResponse>("/frontend/body-types", { method: "GET" });
  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from body types API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load body types", {
      status: 400,
      body: { message: res.message },
    });
  }
  const rows = res.data?.data;
  if (!Array.isArray(rows)) {
    throw new ApiError("Body types list was missing from the response", { status: 502, body: null });
  }
  return rows
    .filter((b) => !isInactive(b))
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name))
    .map(mapBodyTypeToListItem);
}
