// app/api/volunteers/[id]/update-status/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = process.env.BACK_END || "http://3.107.236.25";
const UPSTREAM_BASE = BASE.replace(/\/+$/, "");

// ---- helpers ----
function unauthorized() {
  return NextResponse.json(
    { detail: "Authentication credentials were not provided." },
    { status: 401 }
  );
}

function authHeader() {
  const token = cookies().get("access")?.value; // cookie name: 'access'
  return token ? { Authorization: `Bearer ${token}` } : null;
}

// ---------- POST /api/volunteers/:id/update-status/ ----------
export async function POST(req, { params }) {
  const auth = authHeader();
  if (!auth) return unauthorized();

  const { id } = params || {};
  if (!id) {
    return NextResponse.json({ detail: "Missing volunteer id" }, { status: 400 });
  }

  try {
    const target = `${UPSTREAM_BASE}/api/volunteers/${id}/update-status/`;

    // Read JSON from incoming request
    const bodyText = await req.text();
    const headers = {
      ...auth,
      "content-type": "application/json",
      accept: "application/json",
    };

    const upstream = await fetch(target, {
      method: "POST",
      headers,
      body: bodyText,
      redirect: "manual",
    });

    const respCT = upstream.headers.get("content-type") || "application/json";
    const payload = await upstream.text().catch(() => "");
    return new NextResponse(payload, {
      status: upstream.status,
      headers: { "content-type": respCT },
    });
  } catch (e) {
    return NextResponse.json(
      { detail: "Proxy error", error: String(e) },
      { status: 500 }
    );
  }
}
