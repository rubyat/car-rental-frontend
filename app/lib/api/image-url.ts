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
  const base = process.env.NEXT_PUBLIC_IMAGE_URL?.replace(/\/$/, "") ?? "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!base) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "NEXT_PUBLIC_IMAGE_URL is not set; using path as relative URL only. Add it in .env.local."
      );
    }
    return normalized;
  }
  return `${base}${normalized}`;
}
