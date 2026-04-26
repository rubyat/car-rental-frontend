import { apiRequest } from "../client";
import { ApiError } from "../errors";
import { mapBrandToListItem } from "./map";
import type { BrandDto, BrandListItem, BrandsApiResponse } from "./types";

export type { BrandDto, BrandListItem, BrandsApiResponse } from "./types";

function isBrandInactive(b: BrandDto): boolean {
  const v = b.is_active;
  return v === false || v === 0;
}

/**
 * Fetches active brands for the “Rent by brands” section.
 * `NEXT_PUBLIC_API_URL` should include `/api/v1` (e.g. …/api/v1).
 */
export async function getBrands(): Promise<BrandListItem[]> {
  const res = await apiRequest<BrandsApiResponse>("/frontend/brands", { method: "GET" });
  if (!res || typeof res !== "object") {
    throw new ApiError("Unexpected response from brands API", { status: 502, body: null });
  }
  if (!res.success) {
    throw new ApiError(res.message || "Could not load brands", {
      status: 400,
      body: { message: res.message },
    });
  }
  const rows = res.data?.data;
  if (!Array.isArray(rows)) {
    throw new ApiError("Brands list was missing from the response", { status: 502, body: null });
  }
  return rows
    // Omit only when explicitly inactive (missing is_active = show)
    .filter((b) => !isBrandInactive(b))
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name))
    .map(mapBrandToListItem);
}
