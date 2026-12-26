import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { getProductBySlug, getProducts, products } from "@/data/products";
import { buildLocalizedMetadata } from "@/lib/seo";
import { absoluteUrl, isLocale, locales, type Locale } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((product) => ({ locale, slug: product.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const product = getProductBySlug(slug);
  if (!product) return {};
  const title = `${product.name} — ${product.priceMinor ? new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(product.priceMinor / 100) : ""}`;
  return buildLocalizedMetadata({
    locale: active,
    title,
    description: product.summary[active],
    path: `/products/${product.slug}`,
    image: product.images[0],
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getProducts().filter((item) => item.slug !== product.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: product.brand },
    description: product.summary[active],
    image: product.images.map((image) => absoluteUrl(active, image)),
    url: absoluteUrl(active, `/products/${product.slug}`),
    offers: {
      "@type": "Offer",
      priceCurrency: "PLN",
      price: (product.priceMinor / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      url: absoluteUrl(active, `/products/${product.slug}`),
    },
  };

  return (
    <div className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail product={product} related={related} locale={active} />
    </div>
  );
}
