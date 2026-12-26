"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, LoaderCircle, MessageCircle, Save } from "lucide-react";
import { ORDER_STATUSES, ORDER_STATUS_LABELS, type OrderItem, type OrderRecord, type OrderStatus } from "@/lib/orders";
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

export function AdminOrderDetail({ order, items }: { order: OrderRecord; items: OrderItem[] }) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function saveStatus() {
    if (pending) return;
    setPending(true);
    setMessage("");
    setError("");
    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(order.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || "保存失败");
      setMessage("状态已保存");
      router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "保存失败");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={14} />
        返回订单列表
      </Link>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">订单详情</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">{order.id}</h1>
          <p className="mt-1 text-xs text-slate-500">
            下单时间：{formatDate(order.created_at)}
            {order.updated_at !== order.created_at ? ` · 最近更新：${formatDate(order.updated_at)}` : ""}
          </p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
          当前状态：{ORDER_STATUS_LABELS[order.status]}
        </span>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">客户信息</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">姓名</dt>
                <dd className="mt-1 font-medium text-slate-900">{order.customer_name}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">电话</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2 font-medium text-slate-900">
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
              <div>
                <dt className="text-xs text-slate-500">邮箱</dt>
                <dd className="mt-1 text-slate-700">{order.email || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">语言</dt>
                <dd className="mt-1 text-slate-700">{order.locale === "en" ? "English" : "Polski"}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">收货地址</h2>
            <div className="mt-4 space-y-1 text-sm leading-7 text-slate-700">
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
                <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-900">
                  <strong>订单备注：</strong>
                  {order.notes}
                </p>
              ) : null}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">商品明细</h2>
            <div className="mt-4 overflow-x-auto">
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
                      <td className="py-3 pr-2 font-medium text-slate-900">{item.name}</td>
                      <td className="py-3 pr-2 text-slate-600">{item.flavor}</td>
                      <td className="py-3 text-center text-slate-700">{item.quantity}</td>
                      <td className="py-3 text-right text-slate-600">{formatPln(item.unitPriceMinor)}</td>
                      <td className="py-3 text-right font-medium text-slate-900">{formatPln(item.lineTotalMinor)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>商品金额</dt>
                <dd>{formatPln(order.subtotal_minor)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>运费</dt>
                <dd>{order.shipping_minor === 0 ? "免运费" : formatPln(order.shipping_minor)}</dd>
              </div>
              <div className="flex justify-between pt-1 text-base font-semibold text-slate-900">
                <dt>货到付款金额</dt>
                <dd>{formatPln(order.total_minor)}</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">更新订单状态</h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              订单默认为「新订单」。确认后改为已确认，发货后改为已发货，签收后改为已完成。
            </p>
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as OrderStatus);
                setMessage("");
                setError("");
              }}
              className="mt-4 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-violet-500"
            >
              {ORDER_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {ORDER_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={saveStatus}
              disabled={pending || status === order.status}
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-violet-600 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {pending ? <LoaderCircle size={15} className="animate-spin" /> : status === order.status ? <Check size={15} /> : <Save size={15} />}
              {pending ? "保存中..." : status === order.status ? "当前状态" : "保存状态"}
            </button>
            {message ? <p className="mt-3 text-xs font-medium text-emerald-600">{message}</p> : null}
            {error ? <p className="mt-3 text-xs font-medium text-red-600">{error}</p> : null}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm text-xs leading-6 text-slate-500">
            <h2 className="text-sm font-semibold text-slate-900">订单信息</h2>
            <dl className="mt-3 space-y-2">
              <div className="flex justify-between gap-3">
                <dt>支付方式</dt>
                <dd className="text-slate-800">货到付款（COD）</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>币种</dt>
                <dd className="text-slate-800">{order.currency}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>订单号</dt>
                <dd className="text-slate-800">{order.id}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Locale</dt>
                <dd className="text-slate-800">{order.locale}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
