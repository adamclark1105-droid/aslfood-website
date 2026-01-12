import Link from "next/link";
import { getLangFromSearchParams, t } from "@/lib/i18n";

export default function AboutPage({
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
          {tt.nav.about}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600">
          {lang === "ru"
            ? "Asl Food — магазин кондитерских ингредиентов для домашних кондитеров и профессионалов. Мы делаем ассортимент понятным, а остатки — прозрачными по каждому филиалу."
            : "Asl Food — uy shirinlik ustalari hamda professional konditerlar uchun qandolat ingredientlari do‘koni. Assortimentni tushunarli, qoldiqni esa har bir filial bo‘yicha shaffof qilishni maqsad qilganmiz."}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-zinc-900">
            {lang === "ru" ? "Почему сайт «read-only»?" : "Nega sayt “read-only”?"}
          </div>
          <p className="mt-2 text-sm leading-7 text-zinc-600">
            {lang === "ru"
              ? "Сейчас мы фокусируемся на качестве каталога и интеграции с 1C. Позже добавим корзину, онлайн-заказы, оплату и синхронизацию заказов обратно в 1C."
              : "Hozir biz katalog sifati va 1C integratsiyasiga e’tibor qaratmoqdamiz. Keyinroq savat, onlayn buyurtma, to‘lov hamda buyurtmalarni 1C’ga qayta sinxronlash funksiyalari qo‘shiladi."}
          </p>
        </div>
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-zinc-900">
            {lang === "ru" ? "Данные только из 1C" : "Ma’lumotlar faqat 1C’dan"}
          </div>
          <p className="mt-2 text-sm leading-7 text-zinc-600">
            {lang === "ru"
              ? "Категории, товары, цены и остатки — исключительно из 1C (вручную на сайте не добавляем), чтобы данные всегда совпадали с учетом."
              : "Kategoriya, mahsulot, narx va qoldiq — faqat 1C’dan olinadi (saytga qo‘lda qo‘shilmaydi), shunda ma’lumotlar hisob-kitob bilan doim mos bo‘ladi."}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-rose-100 bg-rose-50 p-6">
        <div className="text-sm font-semibold text-zinc-900">
          {lang === "ru" ? "Дальше" : "Keyingi qadam"}
        </div>
        <p className="mt-2 text-sm text-zinc-700">
          {lang === "ru"
            ? "Посмотрите каталог и выберите филиал вверху страницы."
            : "Katalogni ko‘ring va yuqoridan filialni tanlang."}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-rose-600 px-5 text-sm font-medium text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200"
          >
            {tt.nav.products}
          </Link>
          <Link
            href="/branches"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-rose-100"
          >
            {tt.nav.branches}
          </Link>
        </div>
      </div>
    </div>
  );
}

