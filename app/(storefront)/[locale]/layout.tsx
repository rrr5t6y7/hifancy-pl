import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgeGate } from "@/components/age-gate";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getCopy } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import { isLocale, locales, SITE_NAME, siteOrigin, type Locale } from "@/lib/site";
import "../../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return {
    metadataBase: new URL(siteOrigin()),
    applicationName: SITE_NAME,
    ...buildLocalizedMetadata({
      locale: active,
      title: t.meta.homeTitle,
      description: t.meta.homeDescription,
      path: "/",
    }),
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;

  return (
    <html lang={active} className="h-full antialiased">
      <body className="min-h-full">
        <CartProvider>
          <div className="site-shell">
            <SiteHeader locale={active} />
            <main className="flex w-full flex-1 flex-col">{children}</main>
            <SiteFooter locale={active} />
            <WhatsAppButton locale={active} />
            <AgeGate locale={active} />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
