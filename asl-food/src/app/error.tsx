"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-3xl border border-rose-100 bg-rose-50 p-6">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        Xatolik yuz berdi
      </h1>
      <p className="mt-2 text-sm text-zinc-700">
        Sahifani yuklashda muammo bo‘ldi. Iltimos, qayta urinib ko‘ring.
      </p>
      <p className="mt-2 text-xs text-zinc-500">
        {error?.digest ? `Digest: ${error.digest}` : null}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-rose-600 px-5 text-sm font-medium text-white shadow-sm hover:bg-rose-700"
        >
          Qayta urinish
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50"
        >
          Bosh sahifa
        </Link>
      </div>
    </div>
  );
}

