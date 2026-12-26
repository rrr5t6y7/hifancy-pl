import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getOrderById, updateOrderStatus } from "@/lib/db";
import { isOrderStatus } from "@/lib/orders";

const noStore = { "Cache-Control": "no-store, no-cache, must-revalidate" };

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: noStore });
  }
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404, headers: noStore });
  return NextResponse.json({ order }, { headers: noStore });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: noStore });
  }
  const { id } = await params;
  let status: unknown;
  try {
    const body = (await request.json()) as { status?: unknown };
    status = body.status;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400, headers: noStore });
  }
  if (!isOrderStatus(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400, headers: noStore });
  }
  try {
    const ok = await updateOrderStatus(id, status);
    if (!ok) return NextResponse.json({ error: "Order not found" }, { status: 404, headers: noStore });
    return NextResponse.json({ ok: true, status }, { headers: noStore });
  } catch (error) {
    console.error("Failed to update order", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500, headers: noStore });
  }
}
