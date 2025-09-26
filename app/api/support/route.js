// app/api/support/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = process.env.BACK_END || "http://3.107.236.25";
const UPSTREAM_BASE = BASE.replace(/\/+$/, "");
const UPSTREAM = `${UPSTREAM_BASE}/api/support/`;

// ---- helpers (same style as volunteers route) ----
function unauthorized() {
  return NextResponse.json(
    { detail: "Authentication credentials were not provided." },
    { status: 401 }
  );
}

// Read JWT from cookie and turn into Authorization header
function authHeader() {
  const token = cookies().get("access")?.value; // cookie name: 'access'
  return token ? { Authorization: `Bearer ${token}` } : null;
}

// ---------- GET (admin list) ----------
export async function GET(req) {
  const auth = authHeader();
  if (!auth) return unauthorized();

  const url = new URL(req.url);
  const target = UPSTREAM + (url.search || "");

  const upstream = await fetch(target, {
    method: "GET",
    headers: { ...auth, Accept: "application/json" },
    cache: "no-store",
    redirect: "manual",
  });

  const ct = upstream.headers.get("content-type") || "application/json";
  const body = await upstream.text().catch(() => "");
  return new NextResponse(body, {
    status: upstream.status,
    headers: { "content-type": ct },
  });
}


const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  // 1) parse body
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { name, email_address, subject, message } = body || {};

  // 2) light validation (same as client)
  const errors = {};
  if (!name?.trim()) errors.name = ["This field is required."];
  if (!email_address?.trim())
    errors.email_address = ["This field is required."];
  else if (!EMAIL_RE.test(email_address.trim()))
    errors.email_address = ["Enter a valid email address."];
  if (!subject?.trim()) errors.subject = ["Subject cannot be empty."];
  if (!message?.trim()) errors.message = ["Message cannot be empty."];

  if (Object.keys(errors).length) {
    return NextResponse.json(errors, { status: 400 });
  }

  // 3) forward to upstream (no auth)
  try {
    const target = UPSTREAM.replace(/\/+$/, "/"); // ensure single trailing slash
    const upstream = await fetch(target, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email_address, subject, message }),
      redirect: "manual", // avoid 308 body loss
      cache: "no-store",
    });

    const ct = upstream.headers.get("content-type") || "application/json";
    const text = await upstream.text().catch(() => "");

    // Pipe upstream status/body/ctype back to client
    return new NextResponse(text, {
      status: upstream.status,
      headers: { "content-type": ct },
    });
  } catch (err) {
    console.error("[Support] Upstream error:", err);
    return NextResponse.json(
      { error: "Upstream unavailable" },
      { status: 502 }
    );
  }
}
