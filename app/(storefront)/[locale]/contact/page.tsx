import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getCopy } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import { isLocale, whatsappHref, WHATSAPP_DISPLAY, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return buildLocalizedMetadata({
    locale: active,
    title: t.meta.contactTitle,
    description: t.contact.body,
    path: "/contact",
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);

  return (
    <div className="content-wrap py-12">
      <div className="panel mx-auto max-w-2xl p-8 sm:p-10">
        <h1 className="display text-3xl font-semibold uppercase">{t.contact.title}</h1>
        <p className="mt-4 text-sm leading-7 text-zinc-400">{t.contact.body}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-5">
            <p className="text-xs uppercase tracking-wider text-zinc-500">{t.footer.whatsappLabel}</p>
            <p className="mt-1 text-lg font-semibold text-white">{WHATSAPP_DISPLAY}</p>
            <p className="mt-1 text-xs text-zinc-500">{t.contact.hours}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-5">
            <p className="text-xs uppercase tracking-wider text-zinc-500">{t.contact.emailLabel}</p>
            <a href={`mailto:${t.footer.email}`} className="mt-1 block break-all text-sm font-semibold text-violet-300 hover:text-violet-200">
              {t.footer.email}
            </a>
            <p className="mt-3 text-xs uppercase tracking-wider text-zinc-500">{t.contact.companyLabel}</p>
            <p className="mt-1 text-xs leading-5 text-zinc-300">{t.footer.companyName}</p>
          </div>
        </div>
        <a
          href={whatsappHref(t.whatsapp.defaultMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-6 border-green-400/60 !bg-[linear-gradient(95deg,#159b4c,#25d366)]"
        >
          <MessageCircle size={17} />
          {t.contact.button}
        </a>
      </div>
    </div>
  );
}
