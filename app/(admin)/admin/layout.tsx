import type { Metadata } from "next";
import "../../globals.css";

export const metadata: Metadata = {
  title: "订单管理 | HIFANCY Polska",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">
        <div className="min-h-screen bg-slate-100 text-slate-900">{children}</div>
      </body>
    </html>
  );
}
