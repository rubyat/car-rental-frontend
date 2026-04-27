/** Matches `.env.example` — used when `NEXT_PUBLIC_IMAGE_URL` is unset (e.g. new clone). */
const DEFAULT_IMAGE_BASE = "http://webapps.mis.digital/test/car/storage";

/**
 * Resolves a path from the API (e.g. `vehicles/photo.jpg` or `/vehicles/photo.jpg`)
 * to an absolute URL using `NEXT_PUBLIC_IMAGE_URL`.
 */
export function storageImageUrl(path: string | null | undefined): string {
  if (path == null || path === "") {
    return "";
  }
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const base = (process.env.NEXT_PUBLIC_IMAGE_URL || DEFAULT_IMAGE_BASE).replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
