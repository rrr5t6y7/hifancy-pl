import { isAdminAuthenticated } from "@/lib/auth";
import { listOrders } from "@/lib/db";
import { ORDER_STATUS_LABELS, parseOrderItems } from "@/lib/orders";

function csvCell(value: string | number | null | undefined): string {
  const text = value == null ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return new Response("Unauthorized", { status: 401 });
  }

  const orders = await listOrders(5000);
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
    "Items",
    "Total PLN",
    "Notes",
    "Locale",
  ];
  const rows = orders.map((order) => {
    const items = parseOrderItems(order)
      .map((item) => `${item.name} / ${item.flavor} x${item.quantity}`)
      .join("; ");
    return [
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
      items,
      (order.total_minor / 100).toFixed(2),
      order.notes ?? "",
      order.locale,
    ].map(csvCell).join(",");
  });

  const csv = `\uFEFF${header.map(csvCell).join(",")}\n${rows.join("\n")}\n`;
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="hifancy-orders-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
