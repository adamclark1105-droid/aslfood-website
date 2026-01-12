export type Lang = "uz" | "ru";

export const DEFAULT_LANG: Lang = "uz";

export function isLang(value: string | null | undefined): value is Lang {
  return value === "uz" || value === "ru";
}

export function getLangFromSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): Lang {
  const raw = searchParams.lang;
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (isLang(value)) return value;
  return DEFAULT_LANG;
}

const DICT = {
  uz: {
    brandTagline: "Qandolat ingredientlari",
    nav: {
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      products: "Mahsulotlar",
      branches: "Filiallar",
      delivery: "Yetkazib berish",
      faq: "FAQ",
      contact: "Aloqa",
    },
    common: {
      branch: "Filial",
      menu: "Menu",
      readOnlyBadge: "Sayt hozircha read-only (onlayn shop emas)",
    },
  },
  ru: {
    brandTagline: "Кондитерские ингредиенты",
    nav: {
      home: "Главная",
      about: "О нас",
      products: "Товары",
      branches: "Филиалы",
      delivery: "Доставка",
      faq: "FAQ",
      contact: "Контакты",
    },
    common: {
      branch: "Филиал",
      menu: "Меню",
      readOnlyBadge: "Сайт пока только для просмотра (не интернет-магазин)",
    },
  },
} as const;

export function t(lang: Lang) {
  return DICT[lang];
}

