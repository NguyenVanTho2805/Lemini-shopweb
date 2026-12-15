import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, adminCredentials, safeEqual, sessionToken } from "@/lib/session";

export async function POST(req: NextRequest) {
  const creds = adminCredentials();
  const token = sessionToken();
  if (!creds || !token) {
    return NextResponse.json(
      { error: "Chưa cấu hình tài khoản quản trị (ADMIN_USERNAME, ADMIN_PASSWORD)" },
      { status: 503 },
    );
  }

  const body = await req.json().catch(() => null);
  const username = typeof body?.username === "string" ? body.username : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (safeEqual(username, creds.username) && safeEqual(password, creds.password)) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return res;
  }

  return NextResponse.json({ error: "Tên đăng nhập hoặc mật khẩu không đúng" }, { status: 401 });
}
