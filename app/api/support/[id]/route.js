// app/api/support/[id]/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = process.env.BACK_END || "http://3.107.236.25";
const API_BASE = BASE.replace(/\/+$/, "");

function targetUrl(id) {
  // Django detail endpoint: /api/support/{id}/
  return `${API_BASE}/api/support/${id}/`;
}

function unauthorized() {
  return NextResponse.json(
    { detail: "Authentication credentials were not provided." },
    { status: 401 }
  );
}

function authHeader() {
  // Same cookie key you used in volunteers proxy
  const token = cookies().get("access")?.value;
  return token ? { Authorization: `Bearer ${token}` } : null;
}

// ---------- GET ----------
export async function GET(req, { params }) {
  const auth = authHeader();
  if (!auth) return unauthorized();

  const upstream = await fetch(
    targetUrl(params.id) + (new URL(req.url).search || ""),
    { cache: "no-store", redirect: "manual", headers: { ...auth, Accept: "application/json" } }
  );

  const ct = upstream.headers.get("content-type") || "application/json";
  const body = await upstream.text().catch(() => "");
  return new NextResponse(body, { status: upstream.status, headers: { "content-type": ct } });
}

// ---------- PATCH (forward as PUT, mirroring your volunteers route) ----------
export async function PATCH(req, { params }) {
  try {
    const auth = authHeader();
    if (!auth) return unauthorized();

    const forward = new Headers({ ...auth, "Content-Type": "application/json", Accept: "application/json" });
    const body = await req.text();

    const upstream = await fetch(targetUrl(params.id), {
      method: "PUT",            // if your backend supports PATCH, switch to "PATCH"
      headers: forward,
      body,
      redirect: "manual",
      // @ts-ignore
      duplex: "half",
    });

    const ct = upstream.headers.get("content-type") || "application/json";
    const payload = await upstream.text().catch(() => "");
    return new NextResponse(payload, { status: upstream.status, headers: { "content-type": ct } });
  } catch (e) {
    return NextResponse.json({ error: "Proxy error", details: String(e) }, { status: 500 });
  }
}

// ---------- DELETE ----------
export async function DELETE(_req, { params }) {
  const auth = authHeader();
  if (!auth) return unauthorized();

  const upstream = await fetch(targetUrl(params.id), {
    method: "DELETE",
    headers: { ...auth },
    redirect: "manual",
  });

  const ct = upstream.headers.get("content-type") || "application/json";
  const body = await upstream.text().catch(() => "");
  return new NextResponse(body, { status: upstream.status, headers: { "content-type": ct } });
}
