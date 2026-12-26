import { getProductBySlug } from "@/data/products";
import { getCopy } from "@/lib/i18n";
import { SHIPPING_FEE_MINOR, type Locale } from "@/lib/site";

export const ORDER_STATUSES = ["new", "confirmed", "shipped", "delivered", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "新订单",
  confirmed: "已确认",
  shipped: "已发货",
  delivered: "已完成",
  cancelled: "已取消",
};

export const ORDER_STATUS_LABELS_PL: Record<OrderStatus, string> = {
  new: "Nowe",
  confirmed: "Potwierdzone",
  shipped: "Wysłane",
  delivered: "Dostarczone",
  cancelled: "Anulowane",
};

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && (ORDER_STATUSES as readonly string[]).includes(value);
}

export type OrderItem = {
  slug: string;
  name: string;
  flavor: string;
  quantity: number;
  unitPriceMinor: number;
  lineTotalMinor: number;
};

export type OrderRecord = {
  id: string;
  created_at: string;
  updated_at: string;
  status: OrderStatus;
  payment_method: string;
  currency: string;
  locale: string;
  subtotal_minor: number;
  shipping_minor: number;
  total_minor: number;
  customer_name: string;
  phone: string;
  email: string | null;
  street: string;
  apartment: string | null;
  postal_code: string;
  city: string;
  notes: string | null;
  items_json: string;
  ip: string | null;
  user_agent: string | null;
};

export type PricedOrder = {
  id: string;
  locale: Locale;
  items: OrderItem[];
  subtotalMinor: number;
  shippingMinor: number;
  totalMinor: number;
  customer: {
    fullName: string;
    phone: string;
    email: string | null;
    street: string;
    apartment: string | null;
    postalCode: string;
    city: string;
    notes: string | null;
  };
};

export function parseOrderItems(order: Pick<OrderRecord, "items_json">): OrderItem[] {
  try {
    const parsed = JSON.parse(order.items_json);
    return Array.isArray(parsed) ? (parsed as OrderItem[]) : [];
  } catch {
    return [];
  }
}

function randomChars(length: number): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return out;
}

export function generateOrderId(now = new Date()): string {
  const yy = String(now.getUTCFullYear()).slice(-2);
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(now.getUTCDate()).padStart(2, "0");
  return `24V-${yy}${mm}${dd}-${randomChars(4)}`;
}

function normalizePostalCode(value: string): string {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return trimmed;
}

function asString(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

type ValidationResult = { ok: true; order: PricedOrder } | { ok: false; error: string };

export function validateAndPriceOrder(payload: unknown, fallbackLocale: Locale): ValidationResult {
  const t = getCopy(fallbackLocale).checkout.errors;
  if (!payload || typeof payload !== "object") return { ok: false, error: t.empty };
  const body = payload as Record<string, unknown>;
  const locale: Locale = body.locale === "en" ? "en" : "pl";

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return { ok: false, error: t.empty };
  }
  if (body.items.length > 30) {
    return { ok: false, error: t.item };
  }

  const merged = new Map<string, OrderItem>();
  let totalQuantity = 0;

  for (const rawItem of body.items) {
    if (!rawItem || typeof rawItem !== "object") return { ok: false, error: t.item };
    const item = rawItem as Record<string, unknown>;
    const slug = asString(item.slug, 100);
    const flavor = asString(item.flavor, 100);
    const quantity = Number(item.quantity);

    const product = getProductBySlug(slug);
    if (!product || !product.flavors.includes(flavor)) {
      return { ok: false, error: t.item };
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return { ok: false, error: t.quantity };
    }
    totalQuantity += quantity;
    if (totalQuantity > 30) return { ok: false, error: t.quantity };

    const key = `${slug}::${flavor}`;
    const existing = merged.get(key);
    if (existing) {
      existing.quantity += quantity;
      existing.lineTotalMinor = existing.quantity * existing.unitPriceMinor;
    } else {
      merged.set(key, {
        slug,
        name: product.name,
        flavor,
        quantity,
        unitPriceMinor: product.priceMinor,
        lineTotalMinor: product.priceMinor * quantity,
      });
    }
  }

  const customerRaw = body.customer && typeof body.customer === "object"
    ? (body.customer as Record<string, unknown>)
    : {};

  const fullName = asString(customerRaw.fullName, 120);
  const phone = asString(customerRaw.phone, 40);
  const email = asString(customerRaw.email, 160);
  const street = asString(customerRaw.street, 200);
  const apartment = asString(customerRaw.apartment, 120);
  const postalCode = normalizePostalCode(asString(customerRaw.postalCode, 20));
  const city = asString(customerRaw.city, 120);
  const notes = asString(customerRaw.notes, 500);

  if (fullName.length < 2) return { ok: false, error: t.name };
  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 9 || phoneDigits.length > 15) return { ok: false, error: t.phone };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: t.email };
  if (street.length < 3) return { ok: false, error: t.street };
  if (!/^\d{2}-\d{3}$/.test(postalCode)) return { ok: false, error: t.postalCode };
  if (city.length < 2) return { ok: false, error: t.city };
  if (body.consentAge !== true || body.consentTerms !== true) {
    return { ok: false, error: t.consents };
  }

  const items = [...merged.values()];
  const subtotalMinor = items.reduce((sum, item) => sum + item.lineTotalMinor, 0);
  const shippingMinor = SHIPPING_FEE_MINOR;

  return {
    ok: true,
    order: {
      id: generateOrderId(),
      locale,
      items,
      subtotalMinor,
      shippingMinor,
      totalMinor: subtotalMinor + shippingMinor,
      customer: {
        fullName,
        phone,
        email: email || null,
        street,
        apartment: apartment || null,
        postalCode,
        city,
        notes: notes || null,
      },
    },
  };
}
