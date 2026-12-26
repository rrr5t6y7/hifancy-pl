"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Banknote, LoaderCircle, MessageCircle, Minus, Plus, ShieldCheck, Trash2, Truck } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { useCart } from "@/components/cart-provider";
import { getCopy } from "@/lib/i18n";
import { formatPln, localePath, SHIPPING_FEE_MINOR, whatsappHref, type Locale } from "@/lib/site";

type OrderResponse = { orderId?: string; error?: string };

export function CheckoutClient({ locale }: { locale: Locale }) {
  const t = getCopy(locale).checkout;
  const cart = useCart();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  if (placedOrderId) {
    return (
      <div className="content-wrap flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
        <LoaderCircle size={28} className="animate-spin text-violet-300" />
        <p className="mt-4 text-sm text-zinc-400">{t.submitting}</p>
      </div>
    );
  }

  if (!cart.hydrated) {
    return (
      <div className="content-wrap flex min-h-[45vh] items-center justify-center py-16">
        <LoaderCircle size={24} className="animate-spin text-violet-300" />
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="content-wrap py-16">
        <div className="panel mx-auto max-w-xl p-10 text-center">
          <h1 className="display text-2xl font-semibold uppercase">{t.empty}</h1>
          <Link href={localePath(locale, "/products")} className="btn-primary mt-6">
            {t.emptyCta}
          </Link>
        </div>
      </div>
    );
  }

  const lines = cart.items
    .map((item) => ({ item, product: getProductBySlug(item.slug) }))
    .filter((entry): entry is { item: typeof entry.item; product: NonNullable<typeof entry.product> } => Boolean(entry.product));

  const shippingMinor = SHIPPING_FEE_MINOR;
  const totalMinor = cart.subtotalMinor + shippingMinor;
  const waMessage = `Hello, I have a question about my order in the 24vape store: ${lines
    .map(({ item, product }) => `${product.name} (${item.flavor}) x${item.quantity}`)
    .join(", ")}`;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          items: cart.items,
          customer: {
            fullName: String(form.get("fullName") ?? ""),
            phone: String(form.get("phone") ?? ""),
            email: String(form.get("email") ?? ""),
            street: String(form.get("street") ?? ""),
            apartment: String(form.get("apartment") ?? ""),
            postalCode: String(form.get("postalCode") ?? ""),
            city: String(form.get("city") ?? ""),
            notes: String(form.get("notes") ?? ""),
          },
          consentAge: form.get("consentAge") === "on",
          consentTerms: form.get("consentTerms") === "on",
        }),
      });
      const data = (await response.json().catch(() => ({}))) as OrderResponse;
      if (!response.ok || !data.orderId) {
        throw new Error(data.error || t.error);
      }
      cart.clearCart();
      setPlacedOrderId(data.orderId);
      router.push(`${localePath(locale, "/checkout/success")}?order=${encodeURIComponent(data.orderId)}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : t.error);
      setPending(false);
    }
  }

  return (
    <div className="content-wrap py-8">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href={localePath(locale, "/")}>{getCopy(locale).product.home}</Link>
        <span>/</span>
        <span className="text-violet-300">{t.title}</span>
      </nav>
      <div className="mt-4">
        <h1 className="display text-3xl font-semibold uppercase sm:text-4xl">{t.title}</h1>
        <p className="mt-2 text-sm text-zinc-400">{t.subtitle}</p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.25fr_.85fr]">
        <form id="checkout-form" className="space-y-8" onSubmit={submit}>
          <section className="panel p-5 sm:p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t.itemsTitle}</h2>
            <div className="mt-3 divide-y divide-white/10">
              {lines.map(({ item, product }) => (
                <div key={`${item.slug}::${item.flavor}`} className="flex gap-4 py-4">
                  <div className="relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-md border border-white/10 bg-violet-950/20">
                    <Image src={product.images[0]} alt={product.name} fill sizes="74px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-white">{product.name}</p>
                    <p className="mt-1 text-xs text-zinc-400">
                      {t.flavor}: <span className="text-violet-300">{item.flavor}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <div className="qty-box !h-9 w-[124px]">
                        <button
                          type="button"
                          aria-label="−"
                          disabled={item.quantity <= 1}
                          onClick={() => cart.updateQuantity(item.slug, item.flavor, item.quantity - 1)}
                        >
                          <Minus size={13} />
                        </button>
                        <input
                          inputMode="numeric"
                          aria-label={t.quantity}
                          value={item.quantity}
                          onChange={(event) => {
                            const next = Number(event.target.value.replace(/\D/g, "")) || 1;
                            cart.updateQuantity(item.slug, item.flavor, next);
                          }}
                        />
                        <button
                          type="button"
                          aria-label="+"
                          disabled={item.quantity >= 10}
                          onClick={() => cart.updateQuantity(item.slug, item.flavor, item.quantity + 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-300"
                        onClick={() => cart.removeItem(item.slug, item.flavor)}
                      >
                        <Trash2 size={13} />
                        {t.remove}
                      </button>
                    </div>
                  </div>
                  <div className="text-right text-sm font-semibold text-white">
                    {formatPln(product.priceMinor * item.quantity)}
                    <p className="mt-1 text-[10px] font-normal text-zinc-500">{formatPln(product.priceMinor)} / {locale === "pl" ? "szt." : "pc"}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t.formTitle}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs text-zinc-300">
                <span>{t.fullName} <b className="text-red-400">*</b></span>
                <input className="field mt-2" name="fullName" required autoComplete="shipping name" />
              </label>
              <label className="block text-xs text-zinc-300">
                <span>{t.phone} <b className="text-red-400">*</b></span>
                <input className="field mt-2" name="phone" required type="tel" autoComplete="shipping tel" placeholder="+48 600 000 000" />
              </label>
              <label className="block text-xs text-zinc-300 sm:col-span-2">
                <span>{t.email} <b className="text-red-400">*</b></span>
                <input className="field mt-2" name="email" type="email" required autoComplete="shipping email" />
              </label>
              <label className="block text-xs text-zinc-300">
                <span>{t.street} <b className="text-red-400">*</b></span>
                <input className="field mt-2" name="street" required autoComplete="shipping address-line1" />
              </label>
              <label className="block text-xs text-zinc-300">
                <span>{t.apartment}</span>
                <input className="field mt-2" name="apartment" autoComplete="shipping address-line2" />
              </label>
              <label className="block text-xs text-zinc-300">
                <span>{t.postalCode} <b className="text-red-400">*</b></span>
                <input className="field mt-2" name="postalCode" required autoComplete="shipping postal-code" placeholder="00-001" pattern="\d{2}-?\d{3}" />
              </label>
              <label className="block text-xs text-zinc-300">
                <span>{t.city} <b className="text-red-400">*</b></span>
                <input className="field mt-2" name="city" required autoComplete="shipping address-level2" />
              </label>
              <label className="block text-xs text-zinc-300">
                <span>{t.country}</span>
                <select
                  className="field mt-2 cursor-not-allowed opacity-75"
                  defaultValue="PL"
                  disabled
                  aria-readonly="true"
                  aria-label={t.country}
                >
                  <option value="PL">{t.countryValue}</option>
                </select>
                <input type="hidden" name="country" value="PL" />
              </label>
              <label className="block text-xs text-zinc-300 sm:col-span-2">
                <span>{t.notes}</span>
                <textarea className="field mt-2" name="notes" placeholder={t.notesPlaceholder} rows={3} />
              </label>
            </div>

            <div className="mt-6 space-y-3 text-xs text-zinc-300">
              <label className="flex items-start gap-3">
                <input className="mt-0.5 h-4 w-4 accent-violet-500" type="checkbox" name="consentAge" defaultChecked required />
                <span>{t.consentAge}</span>
              </label>
              <label className="flex items-start gap-3">
                <input className="mt-0.5 h-4 w-4 accent-violet-500" type="checkbox" name="consentTerms" defaultChecked required />
                <span>
                  {t.consentTermsPrefix}{" "}
                  <Link className="text-violet-300 underline underline-offset-2" href={localePath(locale, "/terms")} target="_blank">
                    {t.terms}
                  </Link>{" "}
                  {t.and}{" "}
                  <Link className="text-violet-300 underline underline-offset-2" href={localePath(locale, "/privacy")} target="_blank">
                    {t.privacy}
                  </Link>
                  .
                </span>
              </label>
            </div>
          </section>
        </form>

        <aside className="panel sticky top-24 p-5 sm:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t.summaryTitle}</h2>
          <dl className="mt-5 space-y-3 text-xs">
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">{t.subtotal}</dt>
              <dd>{formatPln(cart.subtotalMinor)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">{t.shipping}</dt>
              <dd>{formatPln(shippingMinor)}</dd>
            </div>
            <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
              <dt className="text-base font-semibold text-white">{t.total}</dt>
              <dd className="text-right">
                <strong className="text-2xl font-semibold text-violet-300">{formatPln(totalMinor)}</strong>
              </dd>
            </div>
          </dl>

          <div className="mt-5 rounded-lg border border-violet-500/35 bg-violet-500/10 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-white">
              <Banknote size={16} className="text-violet-300" />
              {t.paymentTitle}
            </p>
            <p className="mt-2 text-[11px] leading-5 text-zinc-400">{t.paymentBody}</p>
          </div>

          {error ? (
            <p className="mt-4 rounded-md border border-red-500/30 bg-red-950/25 p-3 text-xs leading-5 text-red-200">{error}</p>
          ) : null}

          <button
            className="btn-primary mt-5 w-full"
            type="submit"
            form="checkout-form"
            disabled={pending || lines.length === 0}
          >
            {pending ? <LoaderCircle size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
            {pending ? t.submitting : t.submit}
          </button>

          <a
            className="btn-secondary mt-3 flex w-full items-center justify-center gap-2 border-green-500/50 text-green-300 hover:border-green-400 hover:text-green-200"
            href={whatsappHref(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            {getCopy(locale).whatsapp.label}
          </a>

          <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[11px] text-zinc-500">
            <p className="flex items-center gap-2">
              <Truck size={14} className="text-violet-300" />
              {getCopy(locale).product.shippingItems[2]}
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-violet-300" />
              {getCopy(locale).product.shippingItems[1]}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
