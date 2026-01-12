import "server-only";

import { OneCNotConfiguredError, OneCUnavailableError } from "@/services/onec/errors";

function getBaseUrl(): string {
  const baseUrl = process.env.ONEC_BASE_URL?.trim();
  if (!baseUrl) throw new OneCNotConfiguredError("Missing ONEC_BASE_URL");
  return baseUrl.replace(/\/+$/, "");
}

function getRevalidateSeconds(): number {
  const raw = process.env.ONEC_REVALIDATE_SECONDS?.trim();
  const parsed = raw ? Number.parseInt(raw, 10) : 30;
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 30;
}

export async function onecFetchJson<T>(
  path: string,
  opts?: { timeoutMs?: number },
): Promise<{ data: T; cacheSeconds: number }> {
  const baseUrl = getBaseUrl();
  const cacheSeconds = getRevalidateSeconds();

  const url = `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), opts?.timeoutMs ?? 8000);

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(process.env.ONEC_API_KEY
          ? { Authorization: `Bearer ${process.env.ONEC_API_KEY}` }
          : {}),
      },
      // Server-side caching with optional short revalidation.
      next: { revalidate: cacheSeconds },
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new OneCUnavailableError(`1C HTTP ${res.status} for ${path}`);
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      throw new OneCUnavailableError(`1C returned non-JSON content-type: ${contentType}`);
    }

    const data = (await res.json()) as T;
    return { data, cacheSeconds };
  } catch (e) {
    if (e instanceof OneCNotConfiguredError) throw e;
    if (e instanceof OneCUnavailableError) throw e;
    if (e instanceof Error && e.name === "AbortError") {
      throw new OneCUnavailableError("1C request timed out");
    }
    throw new OneCUnavailableError("1C request failed");
  } finally {
    clearTimeout(timeout);
  }
}

