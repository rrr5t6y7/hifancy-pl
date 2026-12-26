import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProducts } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { getCopy } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import { isLocale, localePath, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return buildLocalizedMetadata({
    locale: active,
    title: t.meta.productsTitle,
    description: t.meta.productsDescription,
    path: "/products",
    image: "/images/products/hifancy-dream-45000-1.webp",
  });
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);
  const products = getProducts();

  return (
    <div className="content-wrap py-8">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href={localePath(active, "/")}>{t.product.home}</Link>
        <ChevronRight size={12} />
        <span className="text-violet-300">{t.nav.products}</span>
      </nav>
      <div className="mt-5 max-w-2xl">
        <p className="eyebrow text-violet-300">{t.home.productsEyebrow}</p>
        <h1 className="display mt-2 text-3xl font-semibold uppercase sm:text-4xl">{t.meta.productsTitle}</h1>
        <p className="mt-3 text-sm leading-7 text-zinc-400">{t.meta.productsDescription}</p>
      </div>
      <div className="product-grid mt-8">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} locale={active} />
        ))}
      </div>
    </div>
  );
}
