import { ApiError, mapStatusToMessage, type ApiErrorBody } from "./errors";

const JSON_MIME = "application/json";

/** Matches `.env.example` — used when `NEXT_PUBLIC_API_URL` is unset (e.g. new clone). */
// const DEFAULT_API_BASE = "https://apicar.chaardik.com/api/v1";

const DEFAULT_API_BASE = "http://webapps.mis.digital/test/car/api/v1";

function getBaseUrl(): string {
  const base = (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_BASE).trim();
  return base.replace(/\/$/, "");
}

export type RequestOptions = Omit<RequestInit, "body"> & {
  body?: object | FormData | string | null;
};

async function parseJsonBody(response: Response): Promise<ApiErrorBody | null> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as ApiErrorBody;
  } catch {
    // Raw HTML (e.g. PHP/server crash pages) must never surface as the error message.
    if (text.trimStart().startsWith("<")) return null;
    return { message: text };
  }
}

/**
 * Central HTTP client for the app. Use domain modules (`vehicles`, `bookings`, …) from UI code.
 */
export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, headers: initHeaders, ...rest } = options;
  const url = `${getBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  const headers = new Headers(initHeaders);

  let payload: string | FormData | undefined;
  if (body instanceof FormData) {
    payload = body;
  } else if (body != null && typeof body === "object") {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", JSON_MIME);
    }
    payload = JSON.stringify(body);
  } else if (typeof body === "string") {
    payload = body;
  }

  const response = await fetch(url, {
    ...rest,
    headers,
    body: payload,
  });

  if (!response.ok) {
    const errBody = await parseJsonBody(response);
    const message =
      (errBody && typeof errBody.message === "string" && errBody.message) ||
      mapStatusToMessage(response.status);
    const code =
      errBody && typeof errBody.code === "string" ? errBody.code : undefined;
    throw new ApiError(message, {
      status: response.status,
      code,
      body: errBody,
    });
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  const t = text.trimStart();
  const contentType = response.headers.get("content-type");
  if (
    contentType?.includes(JSON_MIME) ||
    t.startsWith("{") ||
    t.startsWith("[")
  ) {
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new ApiError("Invalid response from server", {
        status: response.status,
        body: { message: text.slice(0, 200) },
      });
    }
  }

  return text as T;
}
