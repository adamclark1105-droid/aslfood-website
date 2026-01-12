import Link from "next/link";
import { getLangFromSearchParams, t } from "@/lib/i18n";

export default function Home({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const lang = getLangFromSearchParams(searchParams);
  const tt = t(lang);

  return (
    <div className="relative">
      <section className="relative overflow-hidden rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 via-white to-white p-6 sm:p-10">
        <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(60%_60%_at_30%_10%,black,transparent)]">
          <div className="h-full w-full bg-[linear-gradient(to_right,rgba(244,63,94,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,63,94,0.10)_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs text-rose-700 ring-1 ring-rose-100">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            {tt.common.readOnlyBadge}
          </div>

          <h1 className="mt-5 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            {lang === "ru"
              ? "Asl Food — кондитерские ингредиенты и упаковка"
              : "Asl Food — qandolat uchun ingredientlar va qadoqlash mahsulotlari"}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
            {lang === "ru"
              ? "Категории, цены и остатки обновляются из 1C. Быстро ищите товары и смотрите реальный остаток по филиалам."
              : "Kategoriyalar, narx va ombor qoldig‘i 1C orqali yangilanadi. Mahsulotlarni tez qidiring va filial bo‘yicha real qoldiqni ko‘ring."}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/products"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-rose-600 px-5 text-sm font-medium text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200"
            >
              {lang === "ru" ? "Смотреть товары" : "Mahsulotlarni ko‘rish"}
            </Link>
            <Link
              href="/branches"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-rose-100"
            >
              {lang === "ru" ? "Филиалы и контакты" : "Filiallar va aloqa"}
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <div className="text-sm font-semibold text-zinc-950">1C</div>
              <div className="mt-1 text-sm text-zinc-600">
                {lang === "ru"
                  ? "Данные не вводятся вручную — только из 1C."
                  : "Ma’lumotlar qo‘lda kiritilmaydi — faqat 1C."}
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <div className="text-sm font-semibold text-zinc-950">
                {lang === "ru" ? "Остатки по филиалам" : "Filial bo‘yicha qoldiq"}
              </div>
              <div className="mt-1 text-sm text-zinc-600">
                {lang === "ru"
                  ? "Реальное количество по каждому филиалу (0 тоже показываем)."
                  : "Har bir filial uchun real son (0 bo‘lsa ham ko‘rsatiladi)."}
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <div className="text-sm font-semibold text-zinc-950">
                {lang === "ru" ? "Быстрый поиск" : "Tez qidiruv"}
              </div>
              <div className="mt-1 text-sm text-zinc-600">
                {lang === "ru"
                  ? "Частичный / fuzzy поиск: “kak tur”, “ner qol dum”…"
                  : "Qisman / fuzzy qidiruv: “kak tur”, “ner qol dum”…"}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
