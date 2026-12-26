import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { listOrders } from "@/lib/db";

const noStore = { "Cache-Control": "no-store, no-cache, must-revalidate" };

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: noStore });
  }
  try {
    const orders = await listOrders();
    return NextResponse.json({ orders }, { headers: noStore });
  } catch (error) {
    console.error("Failed to list orders", error);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500, headers: noStore });
  }
}
