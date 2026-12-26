import { isAdminAuthenticated } from "@/lib/auth";
import { listOrders } from "@/lib/db";
import { ORDER_STATUS_LABELS, parseOrderItems } from "@/lib/orders";
import { buildXlsx, type XlsxRow } from "@/lib/xlsx";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return new Response("Unauthorized", { status: 401 });
  }

  const idsParam = new URL(request.url).searchParams.get("ids");
  const selectedIds = idsParam
    ? new Set(
        idsParam
          .split(",")
          .map((id) => id.trim())
          .filter(Boolean),
      )
    : null;

  const allOrders = await listOrders(5000);
  const orders = selectedIds ? allOrders.filter((order) => selectedIds.has(order.id)) : allOrders;

  const header = [
    "Order ID",
    "Created At",
    "Status",
    "Customer",
    "Phone",
    "Email",
    "Street",
    "Apartment",
    "Postal Code",
    "City",
    "Country",
    "Items",
    "Subtotal PLN",
    "Shipping PLN",
    "Total PLN",
    "Notes",
    "Locale",
  ];

  const rows: XlsxRow[] = [header];
  for (const order of orders) {
    const items = parseOrderItems(order)
      .map((item) => `${item.name} / ${item.flavor} x${item.quantity}`)
      .join("; ");
    rows.push([
      order.id,
      order.created_at,
      ORDER_STATUS_LABELS[order.status] ?? order.status,
      order.customer_name,
      order.phone,
      order.email ?? "",
      order.street,
      order.apartment ?? "",
      order.postal_code,
      order.city,
      "Poland",
      items,
      Number((order.subtotal_minor / 100).toFixed(2)),
      Number((order.shipping_minor / 100).toFixed(2)),
      Number((order.total_minor / 100).toFixed(2)),
      order.notes ?? "",
      order.locale,
    ]);
  }

  const bytes = buildXlsx(rows, "Orders");
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const date = new Date().toISOString().slice(0, 10);
  const fileStem = selectedIds ? "24vape-orders-selected" : "24vape-orders";

  return new Response(buffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${fileStem}-${date}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
