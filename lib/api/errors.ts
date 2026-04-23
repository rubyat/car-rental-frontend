export type ApiErrorBody = {
  message?: string;
  code?: string;
  [key: string]: unknown;
};

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly body: ApiErrorBody | null;

  constructor(
    message: string,
    options: { status: number; code?: string; body: ApiErrorBody | null; cause?: unknown }
  ) {
    super(message, { cause: options.cause });
    this.name = "ApiError";
    this.status = options.status;
    this.code = options.code;
    this.body = options.body;
  }
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}

const STATUS_MESSAGES: Record<number, string> = {
  400: "The request was invalid. Please check your input.",
  401: "You need to sign in to continue.",
  403: "You don’t have access to this resource.",
  404: "The resource was not found.",
  409: "This action conflicts with the current state. Try again.",
  429: "Too many requests. Please wait and try again.",
  500: "Something went wrong on our end. Please try again later.",
  502: "The service is temporarily unavailable.",
  503: "The service is temporarily unavailable.",
};

export function mapStatusToMessage(status: number, fallback = "Request failed. Please try again."): string {
  return STATUS_MESSAGES[status] ?? fallback;
}
