import { BRANCHES } from "@/lib/branches";
import { getLangFromSearchParams, t } from "@/lib/i18n";

export default function ContactPage({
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
          {tt.nav.contact}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {lang === "ru"
            ? "Позвоните в ближайший филиал — подскажем по ассортименту и остаткам."
            : "Yaqin filialga qo‘ng‘iroq qiling — assortiment va qoldiq bo‘yicha yordam beramiz."}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {BRANCHES.map((b) => (
          <div key={b.id} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-zinc-950">{b.name}</div>
            <div className="mt-1 text-sm text-zinc-600">{b.address}</div>
            <div className="mt-4 text-sm">
              <div className="text-xs text-zinc-500">{lang === "ru" ? "Телефон" : "Telefon"}</div>
              <a className="mt-1 inline-block text-sm font-medium text-rose-700 hover:text-rose-800" href={`tel:${b.phone}`}>
                {b.phone}
              </a>
            </div>
            <div className="mt-4 text-sm">
              <div className="text-xs text-zinc-500">{lang === "ru" ? "График" : "Ish vaqti"}</div>
              <div className="mt-1 font-medium text-zinc-900">{b.workingHours}</div>
            </div>
            {b.mapUrl ? (
              <a
                href={b.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50"
              >
                {lang === "ru" ? "Открыть карту" : "Xaritani ochish"}
              </a>
            ) : (
              <div className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-zinc-50 px-5 text-sm text-zinc-600 ring-1 ring-zinc-200">
                {lang === "ru" ? "Карта недоступна" : "Xarita mavjud emas"}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-rose-100 bg-rose-50 p-6">
        <div className="text-sm font-semibold text-zinc-900">
          {lang === "ru" ? "Онлайн-заказы (скоро)" : "Onlayn buyurtma (tez kunda)"}
        </div>
        <p className="mt-2 text-sm text-zinc-700">
          {lang === "ru"
            ? "Мы подготовили структуру для корзины, аккаунтов и оплаты, но пока сайт только информационный."
            : "Savat, akkaunt va to‘lovlar uchun strukturani tayyorladik, ammo hozircha sayt faqat axborot uchun."}
        </p>
      </div>
    </div>
  );
}

