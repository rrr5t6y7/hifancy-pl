import { notFound, redirect } from "next/navigation";
import { AdminOrderDetail } from "@/components/admin-order-detail";
import { isAdminAuthenticated } from "@/lib/auth";
import { getOrderById } from "@/lib/db";
import { parseOrderItems } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminOrderPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin");
  }
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();
  return <AdminOrderDetail order={order} items={parseOrderItems(order)} />;
}
