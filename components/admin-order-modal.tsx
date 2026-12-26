"use client";

import { useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { ORDER_STATUS_LABELS, type OrderItem, type OrderRecord } from "@/lib/orders";
import { formatPln } from "@/lib/site";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function customerWhatsApp(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("0")) digits = `48${digits.slice(1)}`;
  if (digits.length === 9) digits = `48${digits}`;
  return `https://wa.me/${digits}`;
}

export function AdminOrderModal({
  order,
  items,
  onClose,
}: {
  order: OrderRecord;
  items: OrderItem[];
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`订单详情 ${order.id}`}
        className="my-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">订单详情</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900">{order.id}</h2>
            <p className="mt-1 text-xs text-slate-500">
              下单时间：{formatDate(order.created_at)}
              {order.updated_at !== order.created_at ? ` · 最近更新：${formatDate(order.updated_at)}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
              {ORDER_STATUS_LABELS[order.status]}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="max-h-[calc(100vh-10rem)] overflow-y-auto px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <h3 className="text-sm font-semibold text-slate-900">客户信息</h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-xs text-slate-500">姓名</dt>
                  <dd className="text-right font-medium text-slate-900">{order.customer_name}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-xs text-slate-500">电话</dt>
                  <dd className="flex flex-wrap items-center justify-end gap-2 text-right font-medium text-slate-900">
                    {order.phone}
                    <a
                      href={customerWhatsApp(order.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700 hover:bg-green-100"
                    >
                      <MessageCircle size={12} />
                      WhatsApp
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-xs text-slate-500">邮箱</dt>
                  <dd className="break-all text-right text-slate-700">{order.email || "—"}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-xs text-slate-500">语言</dt>
                  <dd className="text-slate-700">{order.locale === "en" ? "English" : "Polski"}</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <h3 className="text-sm font-semibold text-slate-900">收货地址</h3>
              <div className="mt-3 space-y-1 text-sm leading-6 text-slate-700">
                <p className="font-medium text-slate-900">{order.customer_name}</p>
                <p>
                  {order.street}
                  {order.apartment ? ` / ${order.apartment}` : ""}
                </p>
                <p>
                  {order.postal_code} {order.city}
                </p>
                <p>Polska</p>
                {order.notes ? (
                  <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 p-2.5 text-xs leading-5 text-amber-900">
                    <strong>订单备注：</strong>
                    {order.notes}
                  </p>
                ) : null}
              </div>
            </section>
          </div>

          <section className="mt-4 rounded-xl border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-slate-900">商品明细</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="text-xs text-slate-500">
                  <tr>
                    <th className="pb-2 font-medium">商品</th>
                    <th className="pb-2 font-medium">口味</th>
                    <th className="pb-2 text-center font-medium">数量</th>
                    <th className="pb-2 text-right font-medium">单价</th>
                    <th className="pb-2 text-right font-medium">小计</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <tr key={`${item.slug}-${item.flavor}`}>
                      <td className="py-2.5 pr-2 font-medium text-slate-900">{item.name}</td>
                      <td className="py-2.5 pr-2 text-slate-600">{item.flavor}</td>
                      <td className="py-2.5 text-center text-slate-700">{item.quantity}</td>
                      <td className="py-2.5 text-right text-slate-600">{formatPln(item.unitPriceMinor)}</td>
                      <td className="py-2.5 text-right font-medium text-slate-900">
                        {formatPln(item.lineTotalMinor)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <dl className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>商品金额</dt>
                <dd>{formatPln(order.subtotal_minor)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>运费</dt>
                <dd>{formatPln(order.shipping_minor)}</dd>
              </div>
              <div className="flex justify-between pt-1 text-base font-semibold text-slate-900">
                <dt>货到付款金额</dt>
                <dd>{formatPln(order.total_minor)}</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="flex justify-end border-t border-slate-200 px-6 py-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center rounded-md border border-slate-300 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}
