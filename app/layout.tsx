import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { LanguageProvider } from "@/lib/language-context";
import { Suspense } from "react";
import { CulinaryBackground } from "@/components/culinary-background";
import { KitchenTilesPattern } from "@/components/kitchen-tiles-pattern";

export const metadata: Metadata = {
  title: "Stołówka Gwiazda - Profesjonalny catering dla firm i wydarzeń",
  description:
    "Stołówka firmowa, catering weselny, imprezy firmowe, coffee break. Świeże produkty, wyjątkowy smak.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <CulinaryBackground />
        <KitchenTilesPattern />
        <LanguageProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <Navigation />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </Suspense>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
