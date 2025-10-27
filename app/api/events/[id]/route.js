// app/api/events/[id]/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE = process.env.BACK_END || "http://13.54.143.251"; // e.g. http://13.54.143.251

function authHeader() {
  const token = cookies().get("access")?.value;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function forward(method, id, body) {
  const url = `${BASE}/api/events/${id}/`; // Django detail route

  console.log(`Making ${method} request to: ${url}`);
  console.log(`Auth headers:`, authHeader());

  try {
    const res = await fetch(url, {
      method,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...authHeader(),
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      // Add timeout to prevent hanging
      signal: AbortSignal.timeout(10000), // 10 second timeout
    });

    console.log(`Response status: ${res.status} ${res.statusText}`);
    console.log(`Response headers:`, Object.fromEntries(res.headers.entries()));

    if (!res.ok) {
      const errorText = await res.text();
      console.error(`Backend request failed: ${res.status} ${res.statusText}`);
      console.error(`Error response body:`, errorText);
      return NextResponse.json(
        {
          error: `Backend request failed: ${res.status} ${res.statusText}`,
          details: errorText,
          url: url,
        },
        { status: res.status }
      );
    }

    const data = await res.json();
    console.log(`Successfully fetched data:`, data);
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error(`Error fetching from backend:`, error);
    console.error(`Error details:`, {
      message: error.message,
      cause: error.cause,
      stack: error.stack,
    });
    return NextResponse.json(
      {
        error: `Failed to fetch from backend: ${error.message}`,
        details: error.cause || error.stack,
        url: url,
      },
      { status: 500 }
    );
  }
}

export async function GET(_req, { params }) {
  console.log(`GET request for event ID: ${params.id}`);
  console.log(`Backend URL: ${BASE}/api/events/${params.id}/`);

  if (!BASE) {
    console.error("BACK_END environment variable is not set");
    return NextResponse.json(
      { error: "Backend URL not configured" },
      { status: 500 }
    );
  }

  try {
    const result = await forward("GET", params.id);
    console.log(`API response for event ${params.id}:`, result);
    return result;
  } catch (error) {
    console.error(`Error in GET /api/events/${params.id}/:`, error);
    return NextResponse.json(
      { error: `Failed to fetch event: ${error.message}` },
      { status: 500 }
    );
  }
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
