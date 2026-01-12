import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: {
    default: "Asl Food — Qandolat ingredientlari",
    template: "%s — Asl Food",
  },
  description:
    "Asl Food — qandolat ingredientlari do‘koni. Real vaqt ombor qoldig‘i (filiallar bo‘yicha), kategoriyalar va mahsulotlar 1C orqali.",
  metadataBase: new URL("http://localhost:3000"),
  applicationName: "Asl Food",
  keywords: [
    "Asl Food",
    "qandolat ingredientlari",
    "konditerskie ingredienty",
    "Toshkent",
    "Andijon",
  ],
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full">
      <body className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
        <div className="min-h-dvh bg-white text-zinc-950">
          <Suspense
            fallback={
              <div className="sticky top-0 z-50 h-16 border-b border-zinc-200/70 bg-white/85 backdrop-blur" />
            }
          >
            <SiteHeader />
          </Suspense>
          <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
          <Suspense fallback={<div className="h-24 border-t border-zinc-200/70 bg-white" />}>
            <SiteFooter />
          </Suspense>
        </div>
      </body>
    </html>
  );
}
