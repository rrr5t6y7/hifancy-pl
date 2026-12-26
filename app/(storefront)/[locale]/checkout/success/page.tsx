import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { getOrderById } from "@/lib/db";
import { getCopy } from "@/lib/i18n";
import { parseOrderItems } from "@/lib/orders";
import { buildLocalizedMetadata } from "@/lib/seo";
import { formatPln, isLocale, localePath, whatsappHref, type Locale } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "pl";
  const t = getCopy(active);
  return buildLocalizedMetadata({
    locale: active,
    title: t.success.title,
    description: t.success.body,
    path: "/checkout/success",
    noIndex: true,
  });
}

export default async function SuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ order?: string }>;
}) {
  const { locale } = await params;
  const { order: orderId } = await searchParams;
  if (!isLocale(locale)) notFound();
  const active = locale as Locale;
  const t = getCopy(active);
  const order = orderId ? await getOrderById(orderId) : null;

  if (!order) {
    return (
      <div className="content-wrap py-16">
        <div className="panel mx-auto max-w-xl p-10 text-center">
          <h1 className="display text-2xl font-semibold uppercase">{t.success.notFoundTitle}</h1>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{t.success.notFoundBody}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={localePath(active, "/products")} className="btn-primary">
              {t.success.continue}
            </Link>
            <a
              className="btn-secondary border-green-500/50 text-green-300"
              href={whatsappHref(t.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              {t.success.whatsapp}
            </a>
          </div>
        </div>
      </div>
    );
  }

  const items = parseOrderItems(order);

  return (
    <div className="content-wrap py-10 pb-24">
      <div className="mx-auto max-w-2xl">
        <div className="panel p-7 sm:p-9">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-lime-400/40 bg-lime-400/10 text-lime-300">
              <CheckCircle2 size={24} />
            </span>
            <div>
              <h1 className="display text-2xl font-semibold uppercase sm:text-3xl">{t.success.title}</h1>
              <p className="mt-2 text-sm leading-7 text-zinc-400">{t.success.body}</p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 rounded-lg border border-white/10 bg-white/[0.025] p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-zinc-500">{t.success.orderNumber}</dt>
              <dd className="display mt-1 text-lg text-violet-300">{order.id}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">{t.success.status}</dt>
              <dd className="mt-1 text-white">{t.success.statusNew}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">{t.success.payment}</dt>
              <dd className="mt-1 text-white">{t.success.paymentValue}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">{t.success.deliveryTo}</dt>
              <dd className="mt-1 text-white">{order.city}, {order.postal_code}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">{t.success.products}</h2>
            <div className="mt-3 divide-y divide-white/10">
              {items.map((item) => (
                <div key={`${item.slug}-${item.flavor}`} className="flex items-start justify-between gap-4 py-3 text-sm">
                  <div>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {item.flavor} · {item.quantity} × {formatPln(item.unitPriceMinor)}
                    </p>
                  </div>
                  <strong className="whitespace-nowrap text-white">{formatPln(item.lineTotalMinor)}</strong>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-zinc-400">
              <div className="flex justify-between gap-4">
                <span>{t.checkout.subtotal}</span>
                <span>{formatPln(order.subtotal_minor)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>{t.checkout.shipping}</span>
                <span>{formatPln(order.shipping_minor)}</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-sm font-semibold text-white">{t.success.total}</span>
              <strong className="text-2xl text-violet-300">{formatPln(order.total_minor)}</strong>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={localePath(active, "/products")} className="btn-primary">
              {t.success.continue}
            </Link>
            <a
              className="btn-secondary border-green-500/50 text-green-300 hover:border-green-400 hover:text-green-200"
              href={whatsappHref(
                active === "pl"
                  ? `Dzień dobry, mam pytanie do zamówienia ${order.id} w sklepie 24vape.`
                  : `Hello, I have a question about order ${order.id} in the 24vape store.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              {t.success.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
