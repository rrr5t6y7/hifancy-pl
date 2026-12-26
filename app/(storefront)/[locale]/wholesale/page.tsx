import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Mail, MessageCircle, Package, ShieldCheck, Truck } from "lucide-react";
import { getProducts } from "@/data/products";
import { getCopy } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import {
  COMPANY_EMAIL,
  COMPANY_NAME,
  formatPln,
  formatPuffs,
  isLocale,
  whatsappHref,
  WHATSAPP_DISPLAY,
  type Locale,
} from "@/lib/site";

const benefitIcons = [ShieldCheck, Package, Truck, Clock];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return buildLocalizedMetadata({
    locale: active,
    title: t.wholesalePage.metaTitle,
    description: t.wholesalePage.metaDescription,
    path: "/wholesale",
  });
}

export default async function WholesalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);
  const w = t.wholesalePage;
  const products = getProducts();
  const mailto = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(w.emailSubject)}`;

  return (
    <div className="content-wrap py-10 sm:py-14">
      <section className="panel overflow-hidden p-8 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
          <div>
            <p className="eyebrow text-violet-300">{w.eyebrow}</p>
            <h1 className="display mt-3 text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
              {w.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-300">{w.lede}</p>
            <ul className="mt-6 space-y-2.5">
              {w.heroPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-violet-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappHref(t.whatsapp.wholesaleMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary border-green-400/60 !bg-[linear-gradient(95deg,#159b4c,#25d366)]"
              >
                <MessageCircle size={17} />
                {w.whatsappCta}
              </a>
              <a href={mailto} className="btn-secondary">
                <Mail size={16} />
                {w.emailCta}
              </a>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="eyebrow text-violet-300">B2B</p>
            <div className="mt-5 space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t.footer.whatsappLabel}</p>
                <a
                  href={whatsappHref(t.whatsapp.wholesaleMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-lg font-semibold text-green-300 hover:text-green-200"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t.contact.emailLabel}</p>
                <a
                  href={mailto}
                  className="mt-1 block break-all text-sm font-semibold text-violet-300 hover:text-violet-200"
                >
                  {COMPANY_EMAIL}
                </a>
              </div>
              <div className="border-t border-white/10 pt-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t.contact.companyLabel}</p>
                <p className="mt-1 text-xs leading-6 text-zinc-300">{COMPANY_NAME}</p>
              </div>
              <p className="text-xs leading-6 text-zinc-500">{w.companyLine}</p>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl space-y-10">
        <section className="panel p-8 sm:p-10">
          <h2 className="section-title">{w.introTitle}</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-300">
            {w.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-5">
            <h2 className="section-title">{w.catalogTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">{w.catalogNote}</p>
          </div>
          <div className="panel overflow-x-auto p-6">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-white/10 text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                <tr>
                  <th className="pb-3 pr-4 font-medium">{w.catalogModel}</th>
                  <th className="pb-3 pr-4 font-medium">{w.catalogPuffs}</th>
                  <th className="pb-3 pr-4 font-medium">{w.catalogFlavors}</th>
                  <th className="pb-3 font-medium">{w.catalogRrp}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {products.map((product) => (
                  <tr key={product.slug}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={product.images[0]}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-white">{product.name}</p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">{product.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-zinc-300">{formatPuffs(product.puffs)}</td>
                    <td className="py-3 pr-4 text-zinc-300">{product.flavors.length}</td>
                    <td className="whitespace-nowrap py-3 font-semibold text-violet-300">
                      {formatPln(product.priceMinor)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="panel p-8">
            <h2 className="section-title text-2xl">{w.benefitsTitle}</h2>
            <div className="mt-6 space-y-5">
              {w.benefits.map((benefit, index) => {
                const Icon = benefitIcons[index] ?? ShieldCheck;
                return (
                  <div key={benefit.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      <Icon size={17} />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{benefit.title}</h3>
                      <p className="mt-1.5 text-xs leading-6 text-zinc-400">{benefit.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="panel p-8">
            <h2 className="section-title text-2xl">{w.audienceTitle}</h2>
            <ul className="mt-6 space-y-4">
              {w.audience.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-300">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-violet-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className="section-title">{w.processTitle}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {w.process.map((item) => (
              <div key={item.step} className="panel p-6">
                <p className="display text-2xl font-bold text-violet-400">{item.step}</p>
                <h3 className="mt-3 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-zinc-400">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-8 sm:p-10">
          <h2 className="section-title">{w.termsTitle}</h2>
          <ul className="mt-5 space-y-3.5 text-sm leading-7 text-zinc-300">
            {w.terms.map((term) => (
              <li key={term} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="section-title">{w.faqTitle}</h2>
          <div className="mt-5">
            {w.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="panel p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="section-title">{w.contactTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{w.contactBody}</p>
              <p className="mt-3 text-xs text-zinc-500">{w.contactNote}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={whatsappHref(t.whatsapp.wholesaleMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary border-green-400/60 !bg-[linear-gradient(95deg,#159b4c,#25d366)]"
              >
                <MessageCircle size={17} />
                {w.whatsappCta}
              </a>
              <a href={mailto} className="btn-secondary">
                <Mail size={16} />
                {w.emailCta}
              </a>
            </div>
          </div>
        </section>

        <div className="warning-box">
          <strong>{t.product.warningTitle}:</strong> {t.product.warning}
        </div>
      </div>
    </div>
  );
}
