import { getLangFromSearchParams, t } from "@/lib/i18n";

const FAQ_ITEMS = {
  uz: [
    {
      q: "Saytdagi qoldiq qanchalik aniq?",
      a: "Qoldiq 1C’dan olinadi va filiallar bo‘yicha ko‘rsatiladi. Biroq sotuv jarayonida son tez o‘zgarishi mumkin.",
    },
    {
      q: "Qoldiq 0 bo‘lsa ham nega mahsulot ko‘rinadi?",
      a: "Biz 0 qoldiqdagi mahsulotlarni yashirmaymiz — shunda assortiment to‘liq ko‘rinadi va o‘xshash mahsulotni tanlash oson bo‘ladi.",
    },
    {
      q: "Andijon filialida qoldiq nega ko‘rinmasligi mumkin?",
      a: "Andijon filiali hozircha 1C’ga ulanmagan. Qoldiqni telefon orqali aniqlashtirishingiz mumkin.",
    },
    {
      q: "Onlayn buyurtma qachon bo‘ladi?",
      a: "Struktura tayyor: savat, buyurtma, to‘lov va akkauntlar keyingi bosqichda qo‘shiladi.",
    },
  ],
  ru: [
    {
      q: "Насколько точные остатки на сайте?",
      a: "Остатки приходят из 1C и показываются по филиалам. Но в процессе продаж количество может быстро меняться.",
    },
    {
      q: "Почему товары с нулевым остатком не скрываются?",
      a: "Мы не скрываем товары с остатком 0 — так видно весь ассортимент и проще подобрать замену.",
    },
    {
      q: "Почему по филиалу Andijon могут отсутствовать остатки?",
      a: "Филиал Andijon пока не подключен к 1C. Наличие можно уточнить по телефону.",
    },
    {
      q: "Когда появится онлайн-заказ?",
      a: "Структура уже подготовлена: корзина, заказы, оплата и аккаунты будут добавлены на следующем этапе.",
    },
  ],
} as const;

export default function FaqPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const lang = getLangFromSearchParams(searchParams);
  const tt = t(lang);
  const items = FAQ_ITEMS[lang];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
          {tt.nav.faq}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {lang === "ru"
            ? "Частые вопросы по каталогу, остаткам и работе сайта."
            : "Katalog, qoldiq va sayt ishlashi bo‘yicha tez-tez so‘raladigan savollar."}
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.q} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-950">
              {item.q}
            </summary>
            <p className="mt-3 text-sm leading-7 text-zinc-600">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

