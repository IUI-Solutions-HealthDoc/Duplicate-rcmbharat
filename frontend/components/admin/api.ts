export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const isFile = body instanceof FormData;
  const res = await fetch(`/api/cms${path}`, {
    method,
    cache: "no-store",
    headers: { "X-CMS": "1", ...(body && !isFile ? { "Content-Type": "application/json" } : {}) },
    body: isFile ? body : body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = typeof data?.detail === "string" ? data.detail : "Something went wrong. Is the backend running?";
    throw new ApiError(res.status, detail);
  }
  return data as T;
}

export type Schema =
  | { type: "string" }
  | { type: "object"; fields: Record<string, Schema> }
  | { type: "list"; item: Schema | null };

export type Doc = {
  key: string;
  title: string;
  version: number;
  draft: Record<string, unknown>;
  changed: boolean;
  schema: Schema;
  icons: string[];
  created_by: string | null;
  edited_by: string | null;
  edited_at: string | null;
  published_slugs?: string[];
};
