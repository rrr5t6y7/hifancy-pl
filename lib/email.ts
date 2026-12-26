import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { OrderItem, OrderRecord } from "@/lib/orders";
import { COMPANY_EMAIL, COMPANY_NAME, formatPln, WHATSAPP_DISPLAY } from "@/lib/site";

function getEnv(name: string): string | undefined {
  const fromProcess = process.env[name];
  if (fromProcess) return fromProcess;
  try {
    const env = getCloudflareContext().env as Record<string, unknown> | undefined;
    const value = env?.[name];
    return typeof value === "string" ? value : undefined;
  } catch {
    return undefined;
  }
}

function escapeHtml(value: string | null | undefined): string {
  return (value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildOrderEmail(order: OrderRecord, items: OrderItem[], locale: "pl" | "en") {
  const isEn = locale === "en";
  const subject = isEn
    ? `Order confirmation ${order.id} — 24vape`
    : `Potwierdzenie zamówienia ${order.id} — 24vape`;

  const intro = isEn
    ? `We have received your order ${order.id}. We will contact you by phone to confirm delivery.`
    : `Otrzymaliśmy Twoje zamówienie ${order.id}. Skontaktujemy się telefonicznie, aby potwierdzić dostawę.`;

  const labels = isEn
    ? {
        heading: "Thank you for your order!",
        orderNumber: "Order number",
        items: "Items",
        product: "Product",
        flavor: "Flavour",
        qty: "Qty",
        subtotal: "Products total",
        shipping: "Delivery (Poland)",
        total: "To pay on delivery",
        delivery: "Delivery address",
        payment: "Payment",
        paymentValue: "Cash on delivery (COD)",
        notes: "Order notes",
        shippingNote: "Shipping within Poland only.",
        contact: "Questions? Contact us:",
        rights: "All rights reserved.",
      }
    : {
        heading: "Dziękujemy za zamówienie!",
        orderNumber: "Numer zamówienia",
        items: "Produkty",
        product: "Produkt",
        flavor: "Smak",
        qty: "Ilość",
        subtotal: "Wartość produktów",
        shipping: "Dostawa (Polska)",
        total: "Do zapłaty przy odbiorze",
        delivery: "Adres dostawy",
        payment: "Płatność",
        paymentValue: "Płatność przy odbiorze (COD)",
        notes: "Uwagi do zamówienia",
        shippingNote: "Wysyłka tylko na terenie Polski.",
        contact: "Masz pytanie? Skontaktuj się z nami:",
        rights: "Wszelkie prawa zastrzeżone.",
      };

  const itemRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;color:#111827;font-weight:600;">${escapeHtml(item.name)}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;color:#4b5563;">${escapeHtml(item.flavor)}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;color:#4b5563;text-align:center;">${item.quantity}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;color:#111827;text-align:right;white-space:nowrap;">${formatPln(item.lineTotalMinor)}</td>
      </tr>`,
    )
    .join("");

  const textLines = [
    labels.heading,
    "",
    intro,
    "",
    `${labels.orderNumber}: ${order.id}`,
    "",
    ...items.map((item) => `${item.name} / ${item.flavor} x${item.quantity} — ${formatPln(item.lineTotalMinor)}`),
    "",
    `${labels.subtotal}: ${formatPln(order.subtotal_minor)}`,
    `${labels.shipping}: ${formatPln(order.shipping_minor)}`,
    `${labels.total}: ${formatPln(order.total_minor)}`,
    "",
    `${labels.payment}: ${labels.paymentValue}`,
    "",
    `${labels.delivery}:`,
    `${order.customer_name}`,
    `${order.street}${order.apartment ? ` / ${order.apartment}` : ""}`,
    `${order.postal_code} ${order.city}, Poland`,
    ...(order.notes ? ["", `${labels.notes}: ${order.notes}`] : []),
    "",
    `${labels.contact} WhatsApp ${WHATSAPP_DISPLAY} · ${COMPANY_EMAIL}`,
    COMPANY_NAME,
  ];

  const html = `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:24px;background:#f4f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#111827;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
      <div style="background:linear-gradient(120deg,#1c1236,#4c1d95 60%,#7c3aed);padding:28px 28px 22px;color:#ffffff;">
        <img src="https://24vapeonline.com/logo.png" alt="24vape" width="180" style="display:block;width:180px;max-width:100%;height:auto;border:0;margin:0 0 16px;" />
        <h1 style="margin:0;font-size:24px;line-height:1.25;">${labels.heading}</h1>
      </div>
      <div style="padding:24px 28px;">
        <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#374151;">${escapeHtml(intro)}</p>
        <p style="margin:0 0 20px;font-size:13px;color:#6b7280;">${labels.orderNumber}: <strong style="color:#111827;">${escapeHtml(order.id)}</strong></p>

        <h2 style="margin:0 0 8px;font-size:15px;color:#111827;">${labels.items}</h2>
        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f9fafb;">
              <th align="left" style="padding:8px;color:#6b7280;font-weight:500;">${labels.product}</th>
              <th align="left" style="padding:8px;color:#6b7280;font-weight:500;">${labels.flavor}</th>
              <th align="center" style="padding:8px;color:#6b7280;font-weight:500;">${labels.qty}</th>
              <th align="right" style="padding:8px;color:#6b7280;font-weight:500;"></th>
            </tr>
          </thead>
          <tbody>${itemRows}</tbody>
        </table>

        <table role="presentation" style="width:100%;border-collapse:collapse;margin-top:14px;font-size:13px;">
          <tr>
            <td style="padding:4px 0;color:#6b7280;">${labels.subtotal}</td>
            <td align="right" style="padding:4px 0;color:#374151;">${formatPln(order.subtotal_minor)}</td>
          </tr>
          <tr>
            <td style="padding:4px 0;color:#6b7280;">${labels.shipping}</td>
            <td align="right" style="padding:4px 0;color:#374151;">${formatPln(order.shipping_minor)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0 0;border-top:1px solid #e5e7eb;font-weight:700;color:#111827;font-size:15px;">${labels.total}</td>
            <td align="right" style="padding:10px 0 0;border-top:1px solid #e5e7eb;font-weight:700;color:#6d28d9;font-size:17px;">${formatPln(order.total_minor)}</td>
          </tr>
        </table>

        <div style="margin-top:22px;padding:16px;background:#f9fafb;border-radius:10px;font-size:13px;line-height:1.7;color:#374151;">
          <p style="margin:0 0 10px;"><strong>${labels.payment}:</strong> ${labels.paymentValue}</p>
          <p style="margin:0 0 4px;"><strong>${labels.delivery}:</strong></p>
          <p style="margin:0;">${escapeHtml(order.customer_name)}</p>
          <p style="margin:0;">${escapeHtml(order.street)}${order.apartment ? ` / ${escapeHtml(order.apartment)}` : ""}</p>
          <p style="margin:0;">${escapeHtml(order.postal_code)} ${escapeHtml(order.city)}, Poland</p>
          <p style="margin:8px 0 0;color:#6b7280;">${labels.shippingNote}</p>
          ${
            order.notes
              ? `<p style="margin:10px 0 0;padding-top:10px;border-top:1px solid #e5e7eb;"><strong>${labels.notes}:</strong> ${escapeHtml(order.notes)}</p>`
              : ""
          }
        </div>

        <p style="margin:20px 0 0;font-size:13px;line-height:1.7;color:#4b5563;">
          ${labels.contact}<br />
          WhatsApp: <a href="https://wa.me/8613728716463" style="color:#6d28d9;text-decoration:none;">${WHATSAPP_DISPLAY}</a><br />
          E-mail: <a href="mailto:${COMPANY_EMAIL}" style="color:#6d28d9;text-decoration:none;">${COMPANY_EMAIL}</a>
        </p>
      </div>
      <div style="padding:16px 28px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:11px;color:#6b7280;line-height:1.6;">
        <p style="margin:0;">© ${new Date().getFullYear()} ${escapeHtml(COMPANY_NAME)}. ${labels.rights}</p>
      </div>
    </div>
  </body>
</html>`;

  return { subject, html, text: textLines.join("\n") };
}

export async function sendOrderConfirmationEmail(order: OrderRecord, items: OrderItem[]): Promise<boolean> {
  const to = order.email?.trim();
  const apiKey = getEnv("RESEND_API_KEY")?.trim();
  if (!to || !apiKey) return false;

  const from = getEnv("EMAIL_FROM")?.trim() || "vapeonline <support@24vapeonline.com>";
  const locale = order.locale === "en" ? "en" : "pl";
  const content = buildOrderEmail(order, items, locale);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(8_000),
    body: JSON.stringify({
      from,
      to: [to],
      bcc: ["altashades@gmail.com"],
      reply_to: COMPANY_EMAIL,
      subject: content.subject,
      html: content.html,
      text: content.text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend email failed: ${response.status} ${detail.slice(0, 300)}`);
  }
  return true;
}
