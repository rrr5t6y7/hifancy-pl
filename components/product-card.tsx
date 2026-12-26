import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { getCopy } from "@/lib/i18n";
import { formatPln, localePath, type Locale } from "@/lib/site";

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const t = getCopy(locale);
  return (
    <article className="product-card">
      <Link href={localePath(locale, `/products/${product.slug}`)} className="block">
        <div className="product-media">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1040px) 25vw, (min-width: 600px) 50vw, 100vw"
            className="object-cover"
          />
          {product.badge ? (
            <span className="badge absolute left-3 top-3 z-10">{product.badge[locale]}</span>
          ) : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          {product.brand} · {product.puffs.toLocaleString("pl-PL")} {t.productCard.puffs}
        </p>
        <h3 className="mt-2 text-[1.02rem] font-semibold leading-snug text-white">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-400">{product.tagline[locale]}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="product-price text-xl">{formatPln(product.priceMinor)}</p>
            <p className="mt-0.5 text-[10px] text-zinc-500">{t.product.priceNote}</p>
          </div>
          <Link
            href={localePath(locale, `/products/${product.slug}`)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-white transition hover:border-violet-500 hover:text-violet-300"
            aria-label={`${t.productCard.view}: ${product.name}`}
          >
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}
