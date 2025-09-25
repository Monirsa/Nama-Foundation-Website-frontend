// app/api/volunteers/[id]/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = process.env.BACK_END || "http://3.107.236.25";
const API_BASE = BASE.replace(/\/+$/, "");

function targetUrl(id) {
  return `${API_BASE}/api/volunteers/${id}/`;
}
function unauthorized() {
  return NextResponse.json(
    { detail: "Authentication credentials were not provided." },
    { status: 401 }
  );
}
function authHeader() {
  const token = cookies().get("access")?.value;
  return token ? { Authorization: `Bearer ${token}` } : null;
}

// ---------- GET (admin/auth required) ----------
export async function GET(req, { params }) {
  const auth = authHeader();
  if (!auth) return unauthorized();

  const upstream = await fetch(
    targetUrl(params.id) + (new URL(req.url).search || ""),
    { cache: "no-store", redirect: "manual", headers: { ...auth } }
  );

  const ct = upstream.headers.get("content-type") || "";
  const body = await upstream.text().catch(() => "");
  return new NextResponse(body, {
    status: upstream.status,
    headers: { "content-type": ct || "text/plain" },
  });
}

// ---------- PATCH (raw pass-through) ----------
export async function PATCH(req, { params }) {
  try {
    const incoming = new Headers(req.headers);
    const forward = new Headers();
    incoming.forEach((v, k) => {
      const key = k.toLowerCase();
      if (["host", "content-length", "connection", "accept-encoding"].includes(key)) return;
      forward.set(k, v);
    });

    const upstream = await fetch(targetUrl(params.id), {
      method: "PATCH",
      headers: forward,
      body: req.body,
      redirect: "manual",
      // @ts-ignore
      duplex: "half",
    });

    const ct = upstream.headers.get("content-type") || "";
    const body = await upstream.text().catch(() => "");
    return new NextResponse(body, {
      status: upstream.status,
      headers: { "content-type": ct || "text/plain" },
    });
  } catch (e) {
    return NextResponse.json({ error: "Proxy error", details: String(e) }, { status: 500 });
  }
}

// ---------- DELETE (pass-through) ----------
export async function DELETE(_req, { params }) {
  const upstream = await fetch(targetUrl(params.id), {
    method: "DELETE",
    redirect: "manual",
  });
  const ct = upstream.headers.get("content-type") || "";
  const body = await upstream.text().catch(() => "");
  return new NextResponse(body, {
    status: upstream.status,
    headers: { "content-type": ct || "text/plain" },
  });
}
