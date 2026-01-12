"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DEFAULT_LANG, isLang, t } from "@/lib/i18n";

export function SiteFooter() {
  const sp = useSearchParams();
  const langParam = sp.get("lang");
  const lang = isLang(langParam) ? langParam : DEFAULT_LANG;
  const tt = t(lang);

  const persisted = new URLSearchParams();
  const branch = sp.get("branch");
  if (lang) persisted.set("lang", lang);
  if (branch) persisted.set("branch", branch);
  const suffix = persisted.toString();
  const withPersisted = (href: string) => (suffix ? `${href}?${suffix}` : href);

  return (
    <footer className="border-t border-zinc-200/70 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Asl Food
            </div>
            <p className="mt-2 text-sm text-zinc-600">
              {lang === "ru"
                ? "Магазин кондитерских ингредиентов. Товары и остатки показываются из 1C по филиалам."
                : "Qandolat ingredientlari do‘koni. Mahsulotlar va qoldiq 1C orqali filiallar kesimida ko‘rsatiladi."}
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              © {new Date().getFullYear()} Asl Food.{" "}
              {lang === "ru" ? "Все права защищены." : "Barcha huquqlar himoyalangan."}
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-zinc-900">Sahifalar</div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <Link className="text-zinc-600 hover:text-zinc-950" href={withPersisted("/products")}>
                {tt.nav.products}
              </Link>
              <Link className="text-zinc-600 hover:text-zinc-950" href={withPersisted("/branches")}>
                {tt.nav.branches}
              </Link>
              <Link className="text-zinc-600 hover:text-zinc-950" href={withPersisted("/delivery")}>
                {tt.nav.delivery}
              </Link>
              <Link className="text-zinc-600 hover:text-zinc-950" href={withPersisted("/faq")}>
                {tt.nav.faq}
              </Link>
              <Link className="text-zinc-600 hover:text-zinc-950" href={withPersisted("/about")}>
                {tt.nav.about}
              </Link>
              <Link className="text-zinc-600 hover:text-zinc-950" href={withPersisted("/contact")}>
                {tt.nav.contact}
              </Link>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-zinc-900">
              {lang === "ru" ? "Примечание" : "Eslatma"}
            </div>
            <p className="mt-3 text-sm text-zinc-600">
              {lang === "ru" ? (
                <>
                  Это пока <span className="font-medium">не интернет-магазин</span>. Скоро
                  добавим заказы, оплату и доставку.
                </>
              ) : (
                <>
                  Bu sayt hozircha <span className="font-medium">onlayn do‘kon emas</span>.
                  Yaqinda buyurtma, to‘lov va yetkazib berish funksiyalari qo‘shiladi.
                </>
              )}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-rose-50 px-3 py-1 text-xs text-rose-700 ring-1 ring-rose-100">
                Read-only
              </span>
              <span className="rounded-full bg-zinc-50 px-3 py-1 text-xs text-zinc-700 ring-1 ring-zinc-200">
                1C-integratsiya
              </span>
              <span className="rounded-full bg-zinc-50 px-3 py-1 text-xs text-zinc-700 ring-1 ring-zinc-200">
                Filial bo‘yicha qoldiq
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

