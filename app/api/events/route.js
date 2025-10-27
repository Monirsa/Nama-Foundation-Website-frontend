// app/api/events/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const DJANGO_EVENTS_URL = `${
  process.env.BACK_END || "http://13.54.143.251"
}/api/events/`; // e.g. http://13.54.143.251

export async function GET(req) {
  const token = cookies().get("access")?.value;

  // forward any query params (?page=...&search=... etc.)
  const url = new URL(req.url);
  const qs = url.search; // includes leading "?"
  const target = DJANGO_EVENTS_URL + (qs || "");

  console.log(`Fetching events from: ${target}`);
  const dj = await fetch(target, {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    // no cache while developing
    cache: "no-store",
  });

  console.log(`Events API response status: ${dj.status}`);
  const data = await dj.json().catch(() => ({}));
  console.log(`Events API returned ${data?.results?.length || 0} events`);
  if (data?.results?.length > 0) {
    console.log(
      "Sample event statuses:",
      data.results
        .slice(0, 3)
        .map((e) => ({ id: e.id, name: e.eventName, status: e.status }))
    );
  }
  return NextResponse.json(data, { status: dj.status });
}

export async function POST(req) {
  try {
    const flatBody = await req.json();
    // Ensure galleryUrls is an array, even if it comes as null/undefined
    if (flatBody.galleryUrls && !Array.isArray(flatBody.galleryUrls)) {
      flatBody.galleryUrls = [flatBody.galleryUrls];
    }
    if (!flatBody.galleryUrls) {
      flatBody.galleryUrls = [];
    }

    const token = cookies().get("access")?.value;

    const dj = await fetch(DJANGO_EVENTS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(flatBody),
    });

    const data = await dj.json().catch(() => ({}));
    return NextResponse.json(data, { status: dj.status });
  } catch (e) {
    return NextResponse.json(
      { error: "Proxy error", details: String(e) },
      { status: 500 }
    );
  }
}
