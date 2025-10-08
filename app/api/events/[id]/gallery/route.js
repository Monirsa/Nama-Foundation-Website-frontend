import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BASE = (process.env.BACK_END || "").replace(/\/+$/, "");
const HAS_UPSTREAM = Boolean(BASE);

function authHeader(req) {
  const bearer = req.headers.get("authorization");
  if (bearer && bearer.trim()) {
    return { Authorization: bearer.trim() };
  }
  const token = cookies().get("access")?.value;
  return token ? { Authorization: `Bearer ${token}` } : null;
}

function unauthorized() {
  return NextResponse.json(
    { detail: "Authentication credentials were not provided." },
    { status: 401 }
  );
}

function forwardHeaders(source, auth) {
  const headers = new Headers();
  source.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (["host", "content-length", "connection", "accept-encoding"].includes(lower)) {
      return;
    }
    headers.set(key, value);
  });

  if (auth) {
    Object.entries(auth).forEach(([key, value]) => {
      headers.set(key, value);
    });
  }

  return headers;
}

async function respondFromUpstream(upstream, fallbackBody = null) {
  const contentType = upstream.headers.get("content-type") || "application/json";
  const text = await upstream.text().catch(() => "");

  if (!text && fallbackBody) {
    return NextResponse.json(fallbackBody, { status: upstream.status });
  }

  if (!text) {
    return new NextResponse("", {
      status: upstream.status,
      headers: { "content-type": contentType },
    });
  }

  return new NextResponse(text, {
    status: upstream.status,
    headers: { "content-type": contentType },
  });
}

export async function POST(req, { params }) {
  const auth = authHeader(req);
  if (!auth) {
    return unauthorized();
  }

  const eventId = params?.id;
  if (!eventId) {
    return NextResponse.json({ detail: "Event id is required." }, { status: 400 });
  }

  if (!HAS_UPSTREAM) {
    const fd = await req.formData();
    const uploaded = fd.getAll("image") || [];
    return NextResponse.json({ uploaded: uploaded.length, caption: fd.get("caption") || null }, { status: 201 });
  }

  try {
    const headers = forwardHeaders(req.headers, auth);

    const init = {
      method: "POST",
      headers,
      body: req.body,
      redirect: "manual",
    };

    if (req.body) {
      init.duplex = "half";
    }

    const upstream = await fetch(`${BASE}/api/events/${eventId}/gallery/`, init);
    return respondFromUpstream(upstream);
  } catch (error) {
    console.error("[events/gallery] POST upstream error", error);
    return NextResponse.json(
      { error: "Upstream unavailable" },
      { status: 502 }
    );
  }
}
