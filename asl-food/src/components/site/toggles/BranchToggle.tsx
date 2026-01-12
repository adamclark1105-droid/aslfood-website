"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BRANCHES, DEFAULT_BRANCH_ID, isBranchId } from "@/lib/branches";
import { DEFAULT_LANG, isLang, t } from "@/lib/i18n";
import { setSearchParam } from "@/lib/url";

export function BranchToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const branch = isBranchId(sp.get("branch")) ? sp.get("branch") : DEFAULT_BRANCH_ID;
  const langParam = sp.get("lang");
  const lang = isLang(langParam) ? langParam : DEFAULT_LANG;
  const tt = t(lang);
  const base = `${pathname}?${sp.toString()}`;

  return (
    <label className="flex items-center gap-2">
      <span className="hidden text-xs text-zinc-500 sm:inline">{tt.common.branch}</span>
      <select
        value={branch ?? DEFAULT_BRANCH_ID}
        onChange={(e) => router.push(setSearchParam(base, "branch", e.target.value))}
        className="h-9 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-800 shadow-sm outline-none focus:border-rose-200 focus:ring-4 focus:ring-rose-100"
        aria-label={tt.common.branch}
      >
        {BRANCHES.map((b) => (
          <option key={b.id} value={b.id}>
            {b.id === "chorsu" ? "Chorsu" : b.id === "yakkasaroy" ? "Yakkasaroy" : "Andijon"}
          </option>
        ))}
      </select>
    </label>
  );
}

