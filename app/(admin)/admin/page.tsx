import { AdminDashboard } from "@/components/admin-dashboard";
import { AdminLogin } from "@/components/admin-login";
import { isAdminAuthenticated } from "@/lib/auth";
import { listOrders } from "@/lib/db";
import type { OrderRecord } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    return <AdminLogin />;
  }

  let orders: OrderRecord[] = [];
  let loadError = "";
  try {
    orders = await listOrders();
  } catch (error) {
    console.error("Failed to load orders for admin", error);
    loadError = "无法读取订单数据库，请确认 D1 已创建并执行了 db/schema.sql。";
  }

  return <AdminDashboard initialOrders={orders} loadError={loadError} />;
}
