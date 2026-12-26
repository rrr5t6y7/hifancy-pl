import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCookieOptions, createAdminSessionToken, getAdminPassword } from "@/lib/auth";

const noStore = { "Cache-Control": "no-store, no-cache, must-revalidate" };

export async function POST(request: Request) {
  let password = "";
  try {
    const body = (await request.json()) as { password?: string };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "请求格式错误" }, { status: 400, headers: noStore });
  }

  const expected = getAdminPassword();
  if (!expected) {
    return NextResponse.json(
      { error: "管理后台尚未配置密码，请设置 ADMIN_PASSWORD secret。" },
      { status: 503, headers: noStore },
    );
  }

  if (!password || password !== expected) {
    return NextResponse.json({ error: "密码错误" }, { status: 401, headers: noStore });
  }

  const token = await createAdminSessionToken();
  const response = NextResponse.json({ ok: true }, { headers: noStore });
  response.cookies.set(ADMIN_COOKIE, token, adminCookieOptions);
  return response;
}
