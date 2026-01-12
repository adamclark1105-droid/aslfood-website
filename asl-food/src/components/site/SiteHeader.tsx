"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BranchToggle } from "@/components/site/toggles/BranchToggle";
import { LanguageToggle } from "@/components/site/toggles/LanguageToggle";
import { DEFAULT_LANG, isLang, t } from "@/lib/i18n";

export function SiteHeader() {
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

  const nav = [
    { href: "/", label: tt.nav.home },
    { href: "/about", label: tt.nav.about },
    { href: "/products", label: tt.nav.products },
    { href: "/branches", label: tt.nav.branches },
    { href: "/delivery", label: tt.nav.delivery },
    { href: "/faq", label: tt.nav.faq },
    { href: "/contact", label: tt.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link href={withPersisted("/")} className="group flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 ring-1 ring-rose-100">
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-rose-700">
                AF
              </span>
            </span>
            <div className="leading-tight">
              <div className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight text-zinc-950">
                Asl Food
              </div>
              <div className="text-xs text-zinc-500">{tt.brandTagline}</div>
            </div>
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            <nav className="flex items-center gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={withPersisted(item.href)}
                  className="rounded-full px-3 py-2 text-sm text-zinc-700 hover:bg-rose-50 hover:text-zinc-950"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <BranchToggle />
              <LanguageToggle />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <details className="group relative">
              <summary className="list-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm hover:bg-zinc-50">
                {tt.common.menu}
              </summary>
              <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
                <div className="p-2">
                  <div className="px-2 pb-2">
                    <BranchToggle />
                  </div>
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={withPersisted(item.href)}
                      className="block rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-rose-50 hover:text-zinc-950"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}

