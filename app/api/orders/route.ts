import { NextResponse } from "next/server";
import { insertOrder } from "@/lib/db";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { validateAndPriceOrder } from "@/lib/orders";

const noStore = { "Cache-Control": "no-store, no-cache, must-revalidate" };

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400, headers: noStore });
  }

  const locale = (payload as { locale?: string } | null)?.locale === "en" ? "en" : "pl";
  const result = validateAndPriceOrder(payload, locale);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400, headers: noStore });
  }

  try {
    const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
    const userAgent = request.headers.get("user-agent")?.slice(0, 500) || null;
    const order = await insertOrder(result.order, { ip, userAgent });
    try {
      await sendOrderConfirmationEmail(order, result.order.items);
    } catch (mailError) {
      console.error("Failed to send order confirmation email", mailError);
    }
    return NextResponse.json(
      { orderId: order.id, totalMinor: order.total_minor },
      { status: 201, headers: noStore },
    );
  } catch (error) {
    console.error("Failed to create order", error);
    const message = locale === "pl"
      ? "Nie udało się zapisać zamówienia. Spróbuj ponownie lub napisz na WhatsApp."
      : "We could not save your order. Please try again or message us on WhatsApp.";
    return NextResponse.json({ error: message }, { status: 500, headers: noStore });
  }
}
