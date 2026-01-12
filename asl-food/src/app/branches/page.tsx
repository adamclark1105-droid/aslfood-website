import Link from "next/link";
import { BRANCHES } from "@/lib/branches";
import { getLangFromSearchParams, t } from "@/lib/i18n";

export default function BranchesPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const lang = getLangFromSearchParams(searchParams);
  const tt = t(lang);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
          {tt.nav.branches}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {lang === "ru"
            ? "Адреса, график работы и телефоны всех филиалов."
            : "Barcha filiallarning manzili, ish vaqti va telefon raqamlari."}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {BRANCHES.map((b) => (
          <div key={b.id} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-zinc-950">{b.name}</div>
                <div className="mt-1 text-sm text-zinc-600">{b.address}</div>
              </div>
              {!b.isConnectedToOneC ? (
                <span className="shrink-0 rounded-full bg-rose-50 px-3 py-1 text-xs text-rose-700 ring-1 ring-rose-100">
                  {lang === "ru" ? "1C: нет" : "1C: yo‘q"}
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700 ring-1 ring-emerald-100">
                  {lang === "ru" ? "1C: да" : "1C: ha"}
                </span>
              )}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-zinc-500">{lang === "ru" ? "Время" : "Ish vaqti"}</span>
                <span className="font-medium text-zinc-900">{b.workingHours}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-zinc-500">{lang === "ru" ? "Телефон" : "Telefon"}</span>
                <a className="font-medium text-rose-700 hover:text-rose-800" href={`tel:${b.phone}`}>
                  {b.phone}
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {b.mapUrl ? (
                <a
                  href={b.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50"
                >
                  {lang === "ru" ? "Карта" : "Xarita"}
                </a>
              ) : (
                <span className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-50 px-4 text-sm text-zinc-600 ring-1 ring-zinc-200">
                  {lang === "ru" ? "Карта недоступна" : "Xarita mavjud emas"}
                </span>
              )}
              <Link
                href={`/products?branch=${b.id}${lang ? `&lang=${lang}` : ""}`}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-rose-600 px-4 text-sm font-medium text-white shadow-sm hover:bg-rose-700"
              >
                {lang === "ru" ? "Товары в филиале" : "Filial bo‘yicha"}
              </Link>
            </div>

            {!b.isConnectedToOneC ? (
              <div className="mt-4 rounded-2xl bg-rose-50 p-3 text-xs text-rose-700 ring-1 ring-rose-100">
                {lang === "ru"
                  ? "Примечание: этот филиал пока не подключен к 1C."
                  : "Eslatma: ushbu filial hozircha 1C’ga ulanmagan."}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm">
        <div className="font-medium text-zinc-900">
          {lang === "ru" ? "Нужна помощь?" : "Yordam kerakmi?"}
        </div>
        <p className="mt-2">
          {lang === "ru"
            ? "Свяжитесь с нами — поможем подобрать ингредиенты и уточнить остатки."
            : "Biz bilan bog‘laning — ingredientlarni tanlash va qoldiqni aniqlashda yordam beramiz."}
        </p>
        <div className="mt-4">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50"
          >
            {tt.nav.contact}
          </Link>
        </div>
      </div>
    </div>
  );
}

