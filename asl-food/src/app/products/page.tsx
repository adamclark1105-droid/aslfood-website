import Fuse from "fuse.js";
import Image from "next/image";
import Link from "next/link";
import { BRANCHES, DEFAULT_BRANCH_ID, isBranchId, type BranchId } from "@/lib/branches";
import { DEFAULT_LANG, getLangFromSearchParams, t } from "@/lib/i18n";
import { setSearchParams } from "@/lib/url";
import { getCatalog } from "@/services/onec/catalog";
import type { Product } from "@/services/onec/types";

export const dynamic = "force-dynamic";

function formatPriceUZS(value: number, lang: "uz" | "ru") {
  try {
    return new Intl.NumberFormat(lang === "ru" ? "ru-RU" : "uz-UZ", {
      style: "currency",
      currency: "UZS",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value.toFixed(0)} UZS`;
  }
}

function getSelectedBranchId(searchParams: Record<string, string | string[] | undefined>): BranchId {
  const raw = searchParams.branch;
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (isBranchId(value)) return value;
  return DEFAULT_BRANCH_ID;
}

function applySearch(products: Product[], q: string): Product[] {
  const query = q.trim();
  if (!query) return products;

  const fuse = new Fuse(products, {
    keys: ["name"],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });

  return fuse.search(query).map((r) => r.item);
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const lang = getLangFromSearchParams(searchParams);
  const tt = t(lang);

  const branchId = getSelectedBranchId(searchParams);
  const q = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q) ?? "";
  const category =
    (Array.isArray(searchParams.category) ? searchParams.category[0] : searchParams.category) ??
    "";

  const result = await getCatalog({ lang });

  if (!result.ok) {
    return (
      <div className="space-y-4">
        <div className="rounded-3xl border border-rose-100 bg-rose-50 p-6">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
            {tt.nav.products}
          </h1>
          <p className="mt-2 text-sm text-zinc-700">{result.message}</p>
          {!result.configured ? (
            <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-zinc-700 ring-1 ring-rose-100">
              <div className="font-medium text-zinc-900">
                1C ulanishini sozlash kerak
              </div>
              <div className="mt-1">
                `.env.local` faylida <code className="font-mono">ONEC_BASE_URL</code> ni
                belgilang (README’da ko‘rsatilgan).
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  const categories = result.catalog.categories;
  const categoryExists = category ? categories.some((c) => c.id === category) : true;
  const activeCategory = categoryExists ? category : "";

  let products = result.catalog.products;
  if (activeCategory) products = products.filter((p) => p.categoryId === activeCategory);
  products = applySearch(products, q);

  const base = `/products?${new URLSearchParams(
    Object.entries({
      lang,
      branch: branchId,
      q: q || undefined,
      category: activeCategory || undefined,
    }).filter(([, v]) => typeof v === "string" && v.length > 0) as Array<[string, string]>,
  ).toString()}`;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
              {tt.nav.products}
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              {lang === "ru"
                ? "Категории и товары приходят из 1C. Остатки — по филиалам."
                : "Kategoriyalar va mahsulotlar 1C’dan keladi. Qoldiq — filial bo‘yicha."}
            </p>
          </div>
          <div className="text-xs text-zinc-500">
            {lang === "ru" ? "Кэш" : "Kesh"}: {result.cacheSeconds}s
          </div>
        </div>

        <form action="/products" method="GET" className="mt-5 flex gap-2">
          <input type="hidden" name="lang" value={lang} />
          <input type="hidden" name="branch" value={branchId} />
          {activeCategory ? <input type="hidden" name="category" value={activeCategory} /> : null}
          <input
            name="q"
            defaultValue={q}
            placeholder={lang === "ru" ? "Поиск по названию…" : "Nom bo‘yicha qidirish…"}
            className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm text-zinc-900 shadow-sm outline-none focus:border-rose-200 focus:ring-4 focus:ring-rose-100"
          />
          <button
            type="submit"
            className="h-11 shrink-0 rounded-xl bg-rose-600 px-4 text-sm font-medium text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200"
          >
            {lang === "ru" ? "Найти" : "Qidirish"}
          </button>
        </form>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={setSearchParams(base, { category: null })}
            className={[
              "rounded-full px-4 py-2 text-sm ring-1",
              activeCategory
                ? "bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50"
                : "bg-rose-50 text-rose-700 ring-rose-100",
            ].join(" ")}
          >
            {lang === "ru" ? "Все" : "Barchasi"}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={setSearchParams(base, { category: c.id })}
              className={[
                "rounded-full px-4 py-2 text-sm ring-1",
                activeCategory === c.id
                  ? "bg-rose-50 text-rose-700 ring-rose-100"
                  : "bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50",
              ].join(" ")}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-10 text-center text-sm text-zinc-600">
          {lang === "ru"
            ? "По вашему запросу ничего не найдено."
            : "So‘rovingiz bo‘yicha hech narsa topilmadi."}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} branchId={branchId} lang={lang} />
          ))}
        </div>
      )}

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
        <div className="font-medium text-zinc-900">
          {lang === "ru" ? "Важно" : "Muhim"}
        </div>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            {lang === "ru"
              ? "Товары с нулевым остатком не скрываются — отображаются как «нет в наличии»."
              : "Qoldiq 0 bo‘lgan mahsulotlar yashirilmaydi — “Tugagan” sifatida ko‘rsatiladi."}
          </li>
          <li>
            {lang === "ru"
              ? "Филиал Andijon пока не подключен к 1C — остатки могут отсутствовать."
              : "Andijon filiali hozircha 1C’ga ulanmagan — qoldiq ko‘rsatilmasligi mumkin."}
          </li>
        </ul>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  branchId,
  lang,
}: {
  product: Product;
  branchId: BranchId;
  lang: "uz" | "ru";
}) {
  const selectedStock = product.stockByBranch[branchId];
  const selectedBranch = BRANCHES.find((b) => b.id === branchId);

  const outOfStock = typeof selectedStock === "number" && selectedStock <= 0;
  const unknownStock = typeof selectedStock !== "number";

  return (
    <div className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
      <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-rose-50 to-white">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-zinc-500">
            {lang === "ru" ? "Фото отсутствует" : "Rasm yo‘q"}
          </div>
        )}
        {outOfStock ? (
          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-rose-700 ring-1 ring-rose-100">
            {lang === "ru" ? "Нет в наличии" : "Tugagan"}
          </div>
        ) : null}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-zinc-950">{product.name}</div>
            <div className="mt-1 text-sm text-zinc-600">{formatPriceUZS(product.price, lang)}</div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-xs text-zinc-500">{selectedBranch?.name ?? branchId}</div>
            <div
              className={[
                "mt-1 inline-flex items-center rounded-full px-3 py-1 text-xs ring-1",
                outOfStock
                  ? "bg-rose-50 text-rose-700 ring-rose-100"
                  : unknownStock
                    ? "bg-zinc-50 text-zinc-700 ring-zinc-200"
                    : "bg-emerald-50 text-emerald-700 ring-emerald-100",
              ].join(" ")}
            >
              {unknownStock
                ? lang === "ru"
                  ? "нет данных"
                  : "ma’lumot yo‘q"
                : lang === "ru"
                  ? `остаток: ${selectedStock}`
                  : `qoldiq: ${selectedStock}`}
            </div>
          </div>
        </div>

        <details className="mt-4 rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-200">
          <summary className="cursor-pointer list-none text-xs font-medium text-zinc-800">
            {lang === "ru" ? "Остатки по филиалам" : "Filiallar bo‘yicha qoldiq"}
          </summary>
          <div className="mt-3 space-y-2">
            {BRANCHES.map((b) => {
              const v = product.stockByBranch[b.id];
              const connected = b.isConnectedToOneC;
              const label =
                typeof v === "number"
                  ? String(v)
                  : connected
                    ? lang === "ru"
                      ? "нет данных"
                      : "ma’lumot yo‘q"
                    : lang === "ru"
                      ? "не подключено"
                      : "ulanmagan";

              return (
                <div key={b.id} className="flex items-center justify-between gap-3 text-xs">
                  <div className="text-zinc-600">{b.name}</div>
                  <div className="font-medium text-zinc-900">{label}</div>
                </div>
              );
            })}
          </div>
        </details>
      </div>
    </div>
  );
}

