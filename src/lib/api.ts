export type ApiEnvelope<T = unknown> = {
  data?: T;
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
};

export class ApiError extends Error {
  status: number;
  errors: Record<string, string[]>;

  constructor(message: string, status: number, errors: Record<string, string[]> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`/api/backend/v1/${path.replace(/^\/?(?:api\/v1\/)?/, "")}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
    credentials: "include",
  });

  const text = await response.text();
  let payload: ApiEnvelope<T> = {};
  try {
    payload = text ? (JSON.parse(text) as ApiEnvelope<T>) : {};
  } catch {
    if (!response.ok) {
      throw new ApiError("The server returned an invalid response.", response.status);
    }
  }

  if (!response.ok) {
    const message =
      payload.message ||
      (payload.errors
        ? Object.values(payload.errors).flat().find(Boolean)
        : undefined) ||
      "Request failed.";
    throw new ApiError(String(message), response.status, payload.errors ?? {});
  }

  return payload as T;
}

export function unwrapData<T>(payload: unknown): T | undefined {
  if (!payload || typeof payload !== "object") return undefined;
  const envelope = payload as { data?: T };
  return envelope.data ?? (payload as T);
}
