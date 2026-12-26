"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Download, LogOut, RefreshCw, Search } from "lucide-react";
import { AdminOrderModal } from "@/components/admin-order-modal";
import { ORDER_STATUSES, ORDER_STATUS_LABELS, parseOrderItems, type OrderRecord, type OrderStatus } from "@/lib/orders";
import { formatPln } from "@/lib/site";

const statusStyles: Record<OrderStatus, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  confirmed: "bg-violet-50 text-violet-700 border-violet-200",
  shipped: "bg-amber-50 text-amber-700 border-amber-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-slate-100 text-slate-500 border-slate-200",
};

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

function isToday(value: string): boolean {
  const date = new Date(value);
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

export function AdminDashboard({
  initialOrders,
  loadError,
}: {
  initialOrders: OrderRecord[];
  loadError?: string;
}) {
  const router = useRouter();
  const orders = initialOrders;
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const selectAllRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => {
    const activeOrders = orders.filter((order) => order.status !== "cancelled");
    return {
      total: orders.length,
      newCount: orders.filter((order) => order.status === "new").length,
      today: orders.filter((order) => isToday(order.created_at)).length,
      revenueMinor: activeOrders.reduce((sum, order) => sum + order.total_minor, 0),
    };
  }, [orders]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== "all" && order.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        order.id,
        order.customer_name,
        order.phone,
        order.email ?? "",
        order.city,
        order.postal_code,
        order.street,
        order.items_json,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [orders, query, statusFilter]);

  const filteredIds = useMemo(() => filtered.map((order) => order.id), [filtered]);
  const allFilteredSelected = filteredIds.length > 0 && filteredIds.every((id) => selectedIds.has(id));
  const someFilteredSelected = filteredIds.some((id) => selectedIds.has(id));
  const selectedCount = selectedIds.size;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someFilteredSelected && !allFilteredSelected;
    }
  }, [someFilteredSelected, allFilteredSelected]);

  const activeOrder = activeOrderId ? orders.find((order) => order.id === activeOrderId) ?? null : null;
  const closeModal = useCallback(() => setActiveOrderId(null), []);

  function toggleOne(id: string) {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAllFiltered() {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (allFilteredSelected) filteredIds.forEach((id) => next.delete(id));
      else filteredIds.forEach((id) => next.add(id));
      return next;
    });
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function changeStatus(id: string, status: OrderStatus) {
    setSavingId(id);
    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("update failed");
      router.refresh();
    } catch {
      window.alert("状态更新失败，请重试");
    } finally {
      setSavingId(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  function refresh() {
    setRefreshing(true);
    router.refresh();
    window.setTimeout(() => setRefreshing(false), 700);
  }

  const selectedIdsParam = encodeURIComponent(Array.from(selectedIds).join(","));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">24VAPE · POLSKA</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">订单管理</h1>
          <p className="mt-1 text-xs text-slate-500">COD 订单 · 仅配送波兰 · 运费 25 PLN · 币种 PLN · 订单实时写入 D1</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={refresh}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
            刷新
          </button>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/api/admin/orders/export"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download size={14} />
            导出 XLSX
          </a>
          {selectedCount > 0 ? (
            <a
              href={`/api/admin/orders/export?ids=${selectedIdsParam}`}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-violet-300 bg-violet-50 px-3 text-xs font-medium text-violet-700 hover:bg-violet-100"
            >
              <Download size={14} />
              仅导出勾选 XLSX ({selectedCount})
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex h-9 cursor-not-allowed items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 opacity-45"
            >
              <Download size={14} />
              仅导出勾选 XLSX
            </button>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut size={14} />
            退出登录
          </button>
        </div>
      </header>

      {loadError ? (
        <p className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{loadError}</p>
      ) : null}

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "全部订单", value: stats.total.toLocaleString("zh-CN") },
          { label: "新订单（待处理）", value: stats.newCount.toLocaleString("zh-CN") },
          { label: "今日订单", value: stats.today.toLocaleString("zh-CN") },
          { label: "订单总额（不含已取消）", value: formatPln(stats.revenueMinor) },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
          <div className="relative min-w-[220px] flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索订单号 / 姓名 / 电话 / 城市 / 商品"
              className="h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as "all" | OrderStatus)}
              className="h-10 appearance-none rounded-md border border-slate-300 bg-white pl-3 pr-10 text-sm text-slate-700 outline-none focus:border-violet-500"
            >
              <option value="all">全部状态</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {ORDER_STATUS_LABELS[status]}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              strokeWidth={2}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
          </div>
          <span className="text-xs text-slate-500">共 {filtered.length} 条</span>
          {selectedCount > 0 ? (
            <span className="inline-flex items-center gap-2 text-xs text-violet-700">
              已选 {selectedCount} 项
              <button type="button" onClick={clearSelection} className="underline hover:text-violet-900">
                清空
              </button>
            </span>
          ) : null}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-left text-xs">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="w-10 px-4 py-3 font-medium">
                  <input
                    ref={selectAllRef}
                    type="checkbox"
                    checked={allFilteredSelected}
                    onChange={toggleAllFiltered}
                    aria-label="全选当前列表"
                    className="h-4 w-4 cursor-pointer accent-violet-600"
                  />
                </th>
                <th className="px-4 py-3 font-medium">订单号</th>
                <th className="px-4 py-3 font-medium">下单时间（波兰时间）</th>
                <th className="px-4 py-3 font-medium">客户</th>
                <th className="px-4 py-3 font-medium">电话</th>
                <th className="px-4 py-3 font-medium">城市</th>
                <th className="px-4 py-3 font-medium">商品</th>
                <th className="px-4 py-3 font-medium">金额</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-14 text-center text-sm text-slate-400">
                    暂无订单
                  </td>
                </tr>
              ) : (
                filtered.map((order) => {
                  const items = parseOrderItems(order);
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setActiveOrderId(order.id)}
                      className="cursor-pointer align-top hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selectedIds.has(order.id)}
                          onChange={() => toggleOne(order.id)}
                          aria-label={`选择订单 ${order.id}`}
                          className="h-4 w-4 cursor-pointer accent-violet-600"
                        />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{order.id}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{formatDate(order.created_at)}</td>
                      <td className="px-4 py-3 text-slate-800">{order.customer_name}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{order.phone}</td>
                      <td className="px-4 py-3 text-slate-600">{order.city}</td>
                      <td className="max-w-[260px] px-4 py-3 text-slate-600">
                        {items.map((item) => (
                          <p key={`${item.slug}-${item.flavor}`} className="truncate">
                            {item.name} · {item.flavor} × {item.quantity}
                          </p>
                        ))}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        {formatPln(order.total_minor)}
                      </td>
                      <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                        <div className={`relative inline-flex items-center rounded-full border ${statusStyles[order.status]}`}>
                          <select
                            value={order.status}
                            disabled={savingId === order.id}
                            onChange={(event) => changeStatus(order.id, event.target.value as OrderStatus)}
                            className="h-8 min-w-[96px] appearance-none rounded-full border-0 bg-transparent px-7 text-center text-[11px] font-medium outline-none"
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {ORDER_STATUS_LABELS[status]}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={12}
                            strokeWidth={2.2}
                            className="pointer-events-none absolute right-2.5 opacity-80"
                          />
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setActiveOrderId(order.id);
                          }}
                          className="inline-flex items-center gap-1 font-medium text-violet-700 hover:text-violet-900"
                        >
                          查看详情
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {activeOrder ? (
        <AdminOrderModal order={activeOrder} items={parseOrderItems(activeOrder)} onClose={closeModal} />
      ) : null}
    </div>
  );
}
