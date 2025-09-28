// app/api/events/[id]/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE = process.env.BACK_END; // e.g. http://3.107.236.25

function authHeader() {
  const token = cookies().get("access")?.value;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function forward(method, id, body) {
  const url = `${BASE}/api/events/${id}/`; // Django detail route
  const res = await fetch(url, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...authHeader(),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}

export async function GET(_req, { params }) {
  return forward("GET", params.id);
}

export async function PATCH(req, { params }) {
  const body = await req.json();
  // Ensure galleryUrls is an array, even if it comes as null/undefined
  if (body.galleryUrls && !Array.isArray(body.galleryUrls)) {
    body.galleryUrls = [body.galleryUrls];
  }
  if (!body.galleryUrls) {
    body.galleryUrls = [];
  }
  return forward("PATCH", params.id, body);
}

export async function PUT(req, { params }) {
  const body = await req.json();
  // Ensure galleryUrls is an array, even if it comes as null/undefined
  if (body.galleryUrls && !Array.isArray(body.galleryUrls)) {
    body.galleryUrls = [body.galleryUrls];
  }
  if (!body.galleryUrls) {
    body.galleryUrls = [];
  }
  return forward("PUT", params.id, body);
}

export async function DELETE(_req, { params }) {
  return forward("DELETE", params.id);
}
