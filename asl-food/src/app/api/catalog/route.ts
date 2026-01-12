import { NextResponse } from "next/server";
import { isLang } from "@/lib/i18n";
import { getCatalog } from "@/services/onec/catalog";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const langParam = url.searchParams.get("lang");
  const lang = isLang(langParam) ? langParam : undefined;

  const result = await getCatalog({ lang });
  return NextResponse.json(result, {
    status: result.ok ? 200 : result.configured ? 503 : 424,
  });
}

