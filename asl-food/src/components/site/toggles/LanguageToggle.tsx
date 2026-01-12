"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_LANG, type Lang, isLang } from "@/lib/i18n";
import { setSearchParam } from "@/lib/url";

export function LanguageToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const current = isLang(sp.get("lang")) ? (sp.get("lang") as Lang) : DEFAULT_LANG;
  const base = `${pathname}?${sp.toString()}`;

  function setLang(next: Lang) {
    const href = setSearchParam(base, "lang", next);
    router.push(href);
  }

  return (
    <div className="inline-flex overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setLang("uz")}
        className={[
          "px-3 py-2 text-xs font-medium",
          current === "uz"
            ? "bg-rose-50 text-rose-700"
            : "text-zinc-700 hover:bg-zinc-50",
        ].join(" ")}
        aria-pressed={current === "uz"}
      >
        UZ
      </button>
      <button
        type="button"
        onClick={() => setLang("ru")}
        className={[
          "px-3 py-2 text-xs font-medium",
          current === "ru"
            ? "bg-rose-50 text-rose-700"
            : "text-zinc-700 hover:bg-zinc-50",
        ].join(" ")}
        aria-pressed={current === "ru"}
      >
        RU
      </button>
    </div>
  );
}

