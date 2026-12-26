import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Banknote, MessageCircle, ShieldAlert, Truck } from "lucide-react";
import { getProducts } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { getCopy } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import {
  COMPANY_EMAIL,
  COMPANY_NAME,
  formatPln,
  isLocale,
  localePath,
  siteOrigin,
  whatsappHref,
  type Locale,
} from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return buildLocalizedMetadata({
    locale: active,
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    path: "/",
    image: "/images/products/hifancy-super-70000-1.webp",
  });
}

const trustIcons = [Banknote, Truck, BadgeCheck, ShieldAlert];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);
  const products = getProducts();
  const bySlug = Object.fromEntries(products.map((product) => [product.slug, product]));
  const heroProducts = [
    bySlug["merry-mi-blade-30000"],
    bySlug["hifancy-super-70000"],
    bySlug["hifancy-dream-45000"],
    bySlug["hifancy-space-50000"],
  ].filter(Boolean);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "24vape",
    legalName: COMPANY_NAME,
    url: siteOrigin(),
    logo: `${siteOrigin()}/logo-512.png`,
    email: COMPANY_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+86-137-2871-6463",
      contactType: "customer service",
      availableLanguage: ["pl", "en"],
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <section className="content-wrap home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow text-violet-300">{t.hero.eyebrow}</p>
          <h1 className="display home-hero-title">
            <span>{t.hero.title1}</span>
            <span>{t.hero.title2}</span>
            <span className="accent-text">{t.hero.title3}</span>
          </h1>
          <p className="home-hero-lede">{t.hero.lede}</p>
          <div className="home-hero-actions">
            <Link href={localePath(active, "/products")} className="btn-primary">
              {t.hero.cta}
              <ArrowRight size={15} />
            </Link>
            <Link href="#how" className="btn-secondary">
              {t.hero.secondary}
            </Link>
          </div>
        </div>

        <div className="home-hero-art" aria-hidden="true">
          {heroProducts.map((product, index) => (
            <div key={product.slug} className={`hero-product hero-p${index + 1}`}>
              <Image
                src={product.images[0]}
                alt=""
                fill
                priority={index < 2}
                sizes="(min-width: 980px) 340px, 46vw"
                className="object-cover"
              />
              <div className="hero-product-label">
                <span>{product.name}</span>
                <span>{formatPln(product.priceMinor)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="content-wrap">
        <div className="panel trust-strip">
          {t.trust.map((item, index) => {
            const Icon = trustIcons[index] ?? BadgeCheck;
            return (
              <div key={item.title} className="trust-item">
                <span className="trust-icon">
                  <Icon size={19} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">{item.title}</p>
                  <p className="mt-1.5 text-[11px] leading-5 text-zinc-400">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="products" className="content-wrap mt-16">
        <div className="section-heading">
          <div>
            <p className="eyebrow text-violet-300">{t.home.productsEyebrow}</p>
            <h2 className="section-title mt-2">{t.home.productsTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400">{t.home.productsSubtitle}</p>
          </div>
          <Link href={localePath(active, "/products")} className="btn-secondary">
            {t.home.viewAll}
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} locale={active} />
          ))}
        </div>
      </section>

      <section id="why" className="content-wrap mt-20">
        <div className="panel grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-violet-300">{t.home.whyEyebrow}</p>
            <h2 className="section-title mt-2">{t.home.whyTitle}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">{t.home.whyBody}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["25 zł", active === "pl" ? "dostawa" : "delivery"],
              ["24–48 h", active === "pl" ? "wysyłka" : "dispatch"],
              ["18+", active === "pl" ? "tylko dorośli" : "adults only"],
            ].map(([value, label]) => (
              <div key={label} className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3">
                <strong className="display text-xl text-violet-300">{value}</strong>
                <span className="text-[11px] uppercase tracking-wider text-zinc-500">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="content-wrap mt-20">
        <div className="text-center">
          <p className="eyebrow text-violet-300">{t.home.stepsEyebrow}</p>
          <h2 className="section-title mt-2">{t.home.stepsTitle}</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {t.home.steps.map((step, index) => (
            <div key={step.title} className="panel p-6">
              <span className="display inline-grid h-10 w-10 place-items-center rounded-lg border border-violet-500/40 bg-violet-500/10 text-sm text-violet-200">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-xs leading-6 text-zinc-400">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="content-wrap mt-20">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-violet-300">{t.home.faqEyebrow}</p>
            <h2 className="section-title mt-2">{t.home.faqTitle}</h2>
          </div>
          <div>
            {t.home.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="content-wrap mt-20">
        <div className="panel flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="section-title">{t.home.ctaTitle}</h2>
            <p className="mt-2 text-sm text-zinc-400">{t.home.ctaBody}</p>
          </div>
          <a
            href={whatsappHref(t.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0 border-green-400/60 !bg-[linear-gradient(95deg,#159b4c,#25d366)]"
          >
            <MessageCircle size={17} />
            {t.home.ctaButton}
          </a>
        </div>
      </section>

      <section className="content-wrap mt-10">
        <div className="warning-box">
          <strong>{t.product.warningTitle}:</strong> {t.product.warning}
        </div>
      </section>
    </div>
  );
}
