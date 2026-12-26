"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, CheckCircle2, ChevronRight, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { useCart } from "@/components/cart-provider";
import { getCopy } from "@/lib/i18n";
import { formatPln, localePath, whatsappHref, type Locale } from "@/lib/site";

export function ProductDetail({
  product,
  related,
  locale,
}: {
  product: Product;
  related: Product[];
  locale: Locale;
}) {
  const t = getCopy(locale).product;
  const cart = useCart();
  const router = useRouter();
  const [imageIndex, setImageIndex] = useState<number | null>(null);
  const [flavor, setFlavor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const flavorImage = flavor ? product.flavorImages?.[flavor] : undefined;
  const displayedImage = imageIndex !== null ? product.images[imageIndex] ?? product.images[0] : flavorImage ?? product.images[0];
  const showingFlavorImage = imageIndex === null && Boolean(flavorImage);
  const flavorThumbs = product.flavors
    .map((item) => ({ name: item, src: product.flavorImages?.[item] }))
    .filter((item): item is { name: string; src: string } => Boolean(item.src));
  const canBuy = Boolean(flavor);
  const waMessage = flavor
    ? `Hello, I would like to ask about ${product.name} (${flavor}) in the 24vape store.`
    : `Hello, I would like to ask about ${product.name} in the 24vape store.`;

  const handleBuyNow = () => {
    if (!canBuy) return;
    cart.addItem(product.slug, flavor, quantity);
    router.push(localePath(locale, "/checkout"));
  };

  const handleAdd = () => {
    if (!canBuy) return;
    cart.addItem(product.slug, flavor, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="content-wrap py-8">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href={localePath(locale, "/")}>{t.home}</Link>
        <ChevronRight size={12} />
        <Link href={localePath(locale, "/products")}>{t.products}</Link>
        <ChevronRight size={12} />
        <span className="text-violet-300">{product.name}</span>
      </nav>

      <section className="mt-6 grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <div>
          <div className="gallery-main">
            <Image
              key={displayedImage}
              src={displayedImage}
              alt={showingFlavorImage ? `${product.name} — ${flavor}` : `${product.name} — ${(imageIndex ?? 0) + 1}`}
              fill
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {product.images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setImageIndex(index)}
                className={`thumb-btn ${!showingFlavorImage && (imageIndex ?? 0) === index ? "active" : ""}`}
                aria-label={`${product.name} ${index + 1}`}
              >
                <Image src={src} alt="" fill sizes="68px" className="object-cover" />
              </button>
            ))}
          </div>
          {flavorThumbs.length > 0 ? (
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">{t.flavorsLabel}</p>
              <div className="mt-2 grid grid-cols-5 gap-2 min-[480px]:grid-cols-6 sm:grid-cols-8">
                {flavorThumbs.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setFlavor(item.name);
                      setImageIndex(null);
                      setAdded(false);
                    }}
                    className={`thumb-btn flavor-thumb ${imageIndex === null && flavor === item.name ? "active" : ""}`}
                    title={item.name}
                    aria-label={item.name}
                    aria-pressed={imageIndex === null && flavor === item.name}
                  >
                    <Image src={item.src} alt={item.name} fill sizes="80px" className="object-contain" />
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-500">{product.brand}</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-base font-medium text-violet-300">{product.tagline[locale]}</p>
          <p className="mt-5 text-sm leading-7 text-zinc-400">{product.summary[locale]}</p>

          <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-1">
            <p className="product-price text-3xl">{formatPln(product.priceMinor)}</p>
            <p className="pb-1 text-xs text-zinc-500">{t.priceNote}</p>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow text-white">{t.flavor}</p>
              {!flavor ? <span className="text-[11px] text-amber-300/90">{t.flavorHint}</span> : null}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.flavors.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setFlavor(item);
                    setImageIndex(null);
                    setAdded(false);
                  }}
                  className={`flavor-chip ${flavor === item ? "active" : ""}`}
                  aria-pressed={flavor === item}
                >
                  {item}
                </button>
              ))}
            </div>
            {flavor ? (
              <p className="mt-3 text-xs text-violet-300">
                {t.selectedFlavor}: <strong className="text-white">{flavor}</strong>
              </p>
            ) : null}
          </div>

          <div className="mt-6">
            <p className="eyebrow mb-3 text-white">{t.quantity}</p>
            <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
              <div className="qty-box">
                <button
                  type="button"
                  aria-label="−"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <Minus size={15} />
                </button>
                <input
                  inputMode="numeric"
                  aria-label={t.quantity}
                  value={quantity}
                  onChange={(event) => {
                    const next = Number(event.target.value.replace(/\D/g, "")) || 1;
                    setQuantity(Math.min(10, Math.max(1, next)));
                  }}
                />
                <button
                  type="button"
                  aria-label="+"
                  disabled={quantity >= 10}
                  onClick={() => setQuantity((value) => Math.min(10, value + 1))}
                >
                  <Plus size={15} />
                </button>
              </div>
              <button type="button" className="btn-primary" disabled={!canBuy} onClick={handleBuyNow}>
                <ShoppingBag size={16} />
                {t.buyNow}
              </button>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button type="button" className="btn-secondary" disabled={!canBuy} onClick={handleAdd}>
                {added ? <Check size={16} /> : <Plus size={16} />}
                {added ? t.added : t.addToCart}
              </button>
              <a
                href={whatsappHref(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary border-green-500/50 text-green-300 hover:border-green-400 hover:text-green-200"
              >
                <MessageCircle size={16} />
                {t.askWhatsApp}
              </a>
            </div>
          </div>

          <div className="panel mt-6 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-white">
              <ShieldCheck size={17} className="text-violet-300" />
              {t.shippingTitle}
            </p>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              {t.shippingItems.map((item, index) => (
                <li key={item} className="flex items-start gap-2">
                  {index === 0 ? (
                    <Truck size={14} className="mt-0.5 shrink-0 text-violet-300" />
                  ) : (
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-lime-400" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="eyebrow text-violet-300">{t.descriptionTitle}</p>
          <h2 className="section-title mt-2">{product.name}</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-400">
            {product.description[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="panel p-6">
          <p className="eyebrow text-violet-300">{t.specsTitle}</p>
          <dl className="mt-4">
            {product.specs.map((spec) => (
              <div key={spec.label.en} className="spec-row">
                <dt>{spec.label[locale]}</dt>
                <dd>{spec.value[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mt-10">
        <div className="warning-box">
          <strong>{t.warningTitle}:</strong> {t.warning}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-white/10 pt-10">
          <p className="eyebrow text-violet-300">{t.relatedTitle}</p>
          <div className="product-grid mt-6">
            {related.slice(0, 3).map((item) => (
              <ProductCard key={item.slug} product={item} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
