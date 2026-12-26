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
    title: t.meta.privacyTitle,
    description: t.legal.privacy[0],
    path: "/privacy",
  });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);
  return (
    <div className="content-wrap py-12">
      <article className="panel mx-auto max-w-3xl p-8 sm:p-10">
        <h1 className="display text-3xl font-semibold uppercase">{t.legal.privacyTitle}</h1>
        <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-400">
          {t.legal.privacy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
