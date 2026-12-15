import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/lib/session";

// API calls the storefront (User app) makes without an admin session.
// Everything else under /api/ requires the admin to be signed in.
const PUBLIC_API: { method: string; pattern: RegExp }[] = [
  { method: "GET", pattern: /^\/api\/products(\/[^/]+)?$/ },
  { method: "GET", pattern: /^\/api\/categories$/ },
  { method: "GET", pattern: /^\/api\/promotions$/ },
  { method: "GET", pattern: /^\/api\/reviews$/ },
  { method: "POST", pattern: /^\/api\/reviews$/ },
  { method: "POST", pattern: /^\/api\/orders$/ },
  { method: "PUT", pattern: /^\/api\/orders\/[^/]+$/ }, // customer cancel + payment return
];

function isPublicApi(request: NextRequest): boolean {
  const { pathname, searchParams } = request.nextUrl;
  const method = request.method;
  if (method === "OPTIONS") return true; // CORS preflight
  if (pathname.startsWith("/api/auth/")) return true;
  // A customer may list only their own orders, looked up by email.
  if (method === "GET" && pathname === "/api/orders") return !!searchParams.get("email");
  return PUBLIC_API.some((r) => r.method === method && r.pattern.test(pathname));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/login" || pathname.startsWith("/_next/") || pathname === "/favicon.ico") {
    return NextResponse.next();
  }

  const signedIn = isValidSession(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/api/")) {
    if (signedIn || isPublicApi(request)) return NextResponse.next();
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!signedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|uploads).*)"],
};
