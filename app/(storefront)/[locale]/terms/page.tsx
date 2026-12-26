import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopy } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return buildLocalizedMetadata({
    locale: active,
    title: t.meta.termsTitle,
    description: t.legal.terms[0],
    path: "/terms",
  });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);
  return (
    <div className="content-wrap py-12">
      <article className="panel mx-auto max-w-3xl p-8 sm:p-10">
        <h1 className="display text-3xl font-semibold uppercase">{t.legal.termsTitle}</h1>
        <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-400">
          {t.legal.terms.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="warning-box mt-8">
          <strong>{t.product.warningTitle}:</strong> {t.product.warning}
        </div>
      </article>
    </div>
  );
}
