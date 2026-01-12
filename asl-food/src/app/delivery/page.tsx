import { getLangFromSearchParams, t } from "@/lib/i18n";

export default function DeliveryPage({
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
          {tt.nav.delivery}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {lang === "ru"
            ? "Информационная страница. Онлайн-оформление доставки пока не реализовано."
            : "Axborot sahifasi. Hozircha sayt orqali yetkazib berishni rasmiylashtirish yo‘q."}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-zinc-900">
            {lang === "ru" ? "Как заказать" : "Qanday buyurtma beriladi"}
          </div>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-600">
            <li>
              {lang === "ru"
                ? "Выберите товары в каталоге и уточните наличие по вашему филиалу."
                : "Katalogdan mahsulotlarni toping va o‘zingizga qulay filial bo‘yicha qoldiqni tekshiring."}
            </li>
            <li>
              {lang === "ru"
                ? "Позвоните в филиал и согласуйте комплект, вес/кол-во и замену при необходимости."
                : "Filialga qo‘ng‘iroq qilib, to‘plam, miqdor (yoki vazn) va zarur bo‘lsa muqobilini kelishib oling."}
            </li>
            <li>
              {lang === "ru"
                ? "Доставка/самовывоз — по договоренности с филиалом."
                : "Yetkazib berish yoki olib ketish — filial bilan kelishiladi."}
            </li>
          </ol>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-zinc-900">
            {lang === "ru" ? "Важно" : "Muhim"}
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-600">
            <li>
              {lang === "ru"
                ? "Остатки обновляются из 1C и могут меняться в течение дня."
                : "Qoldiq 1C orqali yangilanadi va kun davomida o‘zgarishi mumkin."}
            </li>
            <li>
              {lang === "ru"
                ? "Филиал Andijon пока не подключен к 1C — уточняйте наличие по телефону."
                : "Andijon filiali hozircha 1C’ga ulanmagan — qoldiqni telefon orqali aniqlashtiring."}
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-rose-100 bg-rose-50 p-6">
        <div className="text-sm font-semibold text-zinc-900">
          {lang === "ru" ? "Скоро" : "Tez kunda"}
        </div>
        <p className="mt-2 text-sm text-zinc-700">
          {lang === "ru"
            ? "Мы добавим оформление заказа онлайн, оплату и статус заказа с синхронизацией в 1C."
            : "Onlayn buyurtma, to‘lov va buyurtma statusini (1C bilan sinxron) qo‘shamiz."}
        </p>
      </div>
    </div>
  );
}

