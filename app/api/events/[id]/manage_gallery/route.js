import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE = process.env.BACK_END || "http://13.54.143.251";

function authHeader(req) {
  const token = cookies().get("access")?.value;
  if (!token) return null;
  return { Authorization: `Bearer ${token}` };
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(req, { params }) {
  const auth = authHeader(req);
  if (!auth) {
    return unauthorized();
  }

  const eventId = params?.id;
  if (!eventId) {
    return NextResponse.json(
      { detail: "Event id is required." },
      { status: 400 }
    );
  }

  try {
    console.log(
      `POST /api/events/${eventId}/manage_gallery/ - Managing gallery for event ${eventId}`
    );

    const formData = await req.formData();
    console.log("Form data keys:", Array.from(formData.keys()));

    const headers = {
      ...auth,
      // Don't set Content-Type, let fetch handle it for FormData
    };

    const init = {
      method: "POST",
      headers,
      body: formData,
    };

    const upstream = await fetch(
      `${BASE}/api/events/${eventId}/manage_gallery/`,
      init
    );

    console.log(`Upstream response status: ${upstream.status}`);

    if (!upstream.ok) {
      const errorText = await upstream.text();
      console.error("Upstream error:", errorText);
      return NextResponse.json(
        { error: "Failed to manage gallery", details: errorText },
        { status: upstream.status }
      );
    }

    const data = await upstream.json();
    console.log("Gallery management successful:", data);

    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("[events/manage_gallery] POST error", error);
    return NextResponse.json(
      { error: "Failed to manage gallery", details: error.message },
      { status: 500 }
    );
  }
}

