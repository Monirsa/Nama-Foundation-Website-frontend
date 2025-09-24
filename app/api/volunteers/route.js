// app/api/volunteers/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";          // <-- important for file streaming
export const dynamic = "force-dynamic";   // optional: prevents caching of the handler

const BASE = process.env.BACK_END; // e.g., http://127.0.0.1:8000
const DJANGO_VOLUNTEERS_URL = `${BASE}/api/volunteers/`;

export async function GET(req) {
  const token = cookies().get("access")?.value;
  const url = new URL(req.url);
  const target = DJANGO_VOLUNTEERS_URL + (url.search || "");
  const res = await fetch(target, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
  });
  const ct = res.headers.get("content-type") || "";
  const data = ct.includes("application/json")
    ? await res.json().catch(() => ({}))
    : { detail: await res.text().catch(() => "") };
  return NextResponse.json(data, { status: res.status });
}

export async function POST(req) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const inForm = await req.formData();

      // Rebuild and PRESERVE filenames
      const outForm = new FormData();
      for (const [key, value] of inForm.entries()) {
        if (value instanceof File) {
          outForm.append(key, value, value.name || "upload.bin"); // <-- filename preserved
        } else {
          outForm.append(key, String(value));
        }
      }

      // Avoid redirects that can drop bodies via proxies
      const res = await fetch(DJANGO_VOLUNTEERS_URL, {
        method: "POST",
        body: outForm,
        redirect: "manual",
      });

      const ct = res.headers.get("content-type") || "";
      const data = ct.includes("application/json")
        ? await res.json().catch(() => ({}))
        : { detail: await res.text().catch(() => "") };

      return NextResponse.json(data, { status: res.status });
    }

    // JSON path
    const body = await req.json();
    const res = await fetch(DJANGO_VOLUNTEERS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      redirect: "manual",
    });
    const ct = res.headers.get("content-type") || "";
    const data = ct.includes("application/json")
      ? await res.json().catch(() => ({}))
      : { detail: await res.text().catch(() => "") };
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json({ error: "Proxy error", details: String(e) }, { status: 500 });
  }
}
