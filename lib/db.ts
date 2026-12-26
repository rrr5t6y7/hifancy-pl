import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { OrderRecord, OrderStatus, PricedOrder } from "@/lib/orders";
import { ORDER_STATUSES } from "@/lib/orders";

type D1RunResult = { success?: boolean; meta?: { changes?: number } };
type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement;
  run: () => Promise<D1RunResult>;
  first: <T = unknown>() => Promise<T | null>;
  all: <T = unknown>() => Promise<{ results?: T[] }>;
};
export type D1DatabaseLike = {
  prepare: (query: string) => D1PreparedStatement;
};

export function getDb(): D1DatabaseLike | null {
  try {
    const env = getCloudflareContext().env as { DB?: D1DatabaseLike } | undefined;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

function requireDb(): D1DatabaseLike {
  const db = getDb();
  if (!db) throw new Error("Database binding DB is not available.");
  return db;
}

export async function insertOrder(order: PricedOrder, meta: { ip: string | null; userAgent: string | null }): Promise<OrderRecord> {
  const db = requireDb();
  const now = new Date().toISOString();
  const record: OrderRecord = {
    id: order.id,
    created_at: now,
    updated_at: now,
    status: "new",
    payment_method: "cod",
    currency: "PLN",
    locale: order.locale,
    subtotal_minor: order.subtotalMinor,
    shipping_minor: order.shippingMinor,
    total_minor: order.totalMinor,
    customer_name: order.customer.fullName,
    phone: order.customer.phone,
    email: order.customer.email,
    street: order.customer.street,
    apartment: order.customer.apartment,
    postal_code: order.customer.postalCode,
    city: order.customer.city,
    notes: order.customer.notes,
    items_json: JSON.stringify(order.items),
    ip: meta.ip,
    user_agent: meta.userAgent,
  };

  // Extremely unlikely id collision — retry a few times with a fresh suffix.
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      await db
        .prepare(
          `INSERT INTO orders (
            id, created_at, updated_at, status, payment_method, currency, locale,
            subtotal_minor, shipping_minor, total_minor,
            customer_name, phone, email, street, apartment, postal_code, city, notes,
            items_json, ip, user_agent
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          record.id,
          record.created_at,
          record.updated_at,
          record.status,
          record.payment_method,
          record.currency,
          record.locale,
          record.subtotal_minor,
          record.shipping_minor,
          record.total_minor,
          record.customer_name,
          record.phone,
          record.email,
          record.street,
          record.apartment,
          record.postal_code,
          record.city,
          record.notes,
          record.items_json,
          record.ip,
          record.user_agent,
        )
        .run();
      return record;
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (attempt < 2 && message.toLowerCase().includes("unique")) {
        record.id = `${record.id.slice(0, -1)}${Math.floor(Math.random() * 9)}`;
        order.id = record.id;
        continue;
      }
      throw error;
    }
  }
  return record;
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  const db = getDb();
  if (!db) return null;
  return db.prepare("SELECT * FROM orders WHERE id = ?").bind(id).first<OrderRecord>();
}

export async function listOrders(limit = 500): Promise<OrderRecord[]> {
  const db = requireDb();
  const result = await db
    .prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT ?")
    .bind(limit)
    .all<OrderRecord>();
  return result.results ?? [];
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<boolean> {
  const db = requireDb();
  if (!ORDER_STATUSES.includes(status)) return false;
  const result = await db
    .prepare("UPDATE orders SET status = ?, updated_at = ? WHERE id = ?")
    .bind(status, new Date().toISOString(), id)
    .run();
  return result.success !== false;
}
