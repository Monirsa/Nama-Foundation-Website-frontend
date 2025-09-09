// app/api/auth/login/route.js
import { NextResponse } from "next/server";
const DJANGO_TOKEN_URL = `${process.env.BACK_END}/api/token/`; // your URL

export async function POST(req) {
  const body = await req.json(); // { username, password }

  const dj = await fetch(DJANGO_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!dj.ok) {
    return NextResponse.json({ message: "Invalid username or password" }, { status: 401 });
  }

  const data = await dj.json(); // { access, refresh }
  if (!data?.access) {
    return NextResponse.json({ message: "Missing 'access' in token response" }, { status: 500 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("access", data.access, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60, // 1h
  });
  if (data.refresh) {
    res.cookies.set("refresh", data.refresh, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7d
    });
  }
  return res;
}
