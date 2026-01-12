import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-10 text-center shadow-sm">
      <div className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
        404
      </div>
      <p className="mt-2 text-sm text-zinc-600">Sahifa topilmadi.</p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-rose-600 px-5 text-sm font-medium text-white shadow-sm hover:bg-rose-700"
        >
          Bosh sahifa
        </Link>
      </div>
    </div>
  );
}

