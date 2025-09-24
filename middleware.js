import { NextResponse } from "next/server";

function isJwtValid(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  try {
    // Base64URL decode the payload without using Node Buffer (edge runtime)
    let base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    // Pad string to proper length
    while (base64.length % 4) base64 += "=";
    const json = atob(base64);
    const payload = JSON.parse(json);
    if (!payload || typeof payload.exp !== "number") return true; // if no exp, assume valid
    const nowSec = Math.floor(Date.now() / 1000);
    return payload.exp > nowSec;
  } catch {
    return false;
  }
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect admin pages
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("access")?.value;
    const valid = isJwtValid(token);
    if (!valid) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
