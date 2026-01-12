import "server-only";

import { BRANCHES, isBranchId } from "@/lib/branches";
import { DEFAULT_LANG, type Lang } from "@/lib/i18n";
import {
  OneCInvalidResponseError,
  OneCNotConfiguredError,
  OneCUnavailableError,
} from "@/services/onec/errors";
import { onecFetchJson } from "@/services/onec/client";
import type { Catalog, CatalogResult, Category, Product } from "@/services/onec/types";

type OneCCatalogResponse = {
  // IMPORTANT:
  // This is a placeholder shape for your future 1C REST API response.
  // Replace/adapt this to your real 1C endpoints and payload.
  categories: Array<{ id: string; name: string }>;
  products: Array<{
    id: string;
    name: string;
    categoryId: string;
    price: number;
    imageUrl?: string;
    stockByBranch?: Record<string, number>;
  }>;
};

function normalizeCatalog(payload: OneCCatalogResponse): Catalog {
  if (!payload || !Array.isArray(payload.categories) || !Array.isArray(payload.products)) {
    throw new OneCInvalidResponseError("Missing categories/products arrays");
  }

  const categories: Category[] = payload.categories
    .filter((c) => typeof c?.id === "string" && typeof c?.name === "string")
    .map((c) => ({ id: c.id, name: c.name }));

  const products: Product[] = payload.products
    .filter(
      (p) =>
        typeof p?.id === "string" &&
        typeof p?.name === "string" &&
        typeof p?.categoryId === "string" &&
        typeof p?.price === "number",
    )
    .map((p) => {
      const stockByBranch: Product["stockByBranch"] = {};
      if (p.stockByBranch && typeof p.stockByBranch === "object") {
        for (const [k, v] of Object.entries(p.stockByBranch)) {
          if (!isBranchId(k)) continue;
          if (typeof v === "number" && Number.isFinite(v)) stockByBranch[k] = v;
        }
      }

      return {
        id: p.id,
        name: p.name,
        categoryId: p.categoryId,
        price: p.price,
        imageUrl: typeof p.imageUrl === "string" ? p.imageUrl : undefined,
        stockByBranch,
      };
    });

  return { categories, products };
}

export async function getCatalog(params?: { lang?: Lang }): Promise<CatalogResult> {
  const lang = params?.lang ?? DEFAULT_LANG;

  try {
    // Placeholder endpoint:
    // Configure your real 1C URL via ONEC_BASE_URL and ensure it exposes something like:
    //   GET /catalog  -> { categories: [...], products: [...] }
    const { data, cacheSeconds } = await onecFetchJson<OneCCatalogResponse>("/catalog");
    const catalog = normalizeCatalog(data);

    return {
      ok: true,
      configured: true,
      catalog,
      fetchedAt: new Date().toISOString(),
      cacheSeconds,
    };
  } catch (e) {
    if (e instanceof OneCNotConfiguredError) {
      return {
        ok: false,
        configured: false,
        error: "not_configured",
        message:
          lang === "ru"
            ? "1C API не настроен (отсутствует ONEC_BASE_URL)."
            : "1C API sozlanmagan (ONEC_BASE_URL yo‘q).",
      };
    }
    if (e instanceof OneCInvalidResponseError) {
      return {
        ok: false,
        configured: true,
        error: "invalid_response",
        message:
          lang === "ru"
            ? "Некорректный ответ от 1C API."
            : "1C API javobi noto‘g‘ri formatda.",
      };
    }
    if (e instanceof OneCUnavailableError) {
      return {
        ok: false,
        configured: true,
        error: "unavailable",
        message:
          lang === "ru"
            ? "1C API временно недоступен. Попробуйте позже."
            : "1C API vaqtincha ishlamayapti. Keyinroq urinib ko‘ring.",
      };
    }

    return {
      ok: false,
      configured: true,
      error: "unavailable",
      message:
        lang === "ru"
          ? "Не удалось получить данные из 1C."
          : "1C’dan ma’lumotlarni olishning imkoni bo‘lmadi.",
    };
  }
}

