// app/api/volunteers/[id]/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE = process.env.BACK_END; // e.g., http://host

function authHeader() {
  const token = cookies().get("access")?.value;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function forward(method, id, { jsonBody, formBody } = {}) {
  const url = `${BASE}/api/volunteers/${id}/`;
  const init = { method, headers: { ...authHeader() }, cache: "no-store" };
  if (formBody) {
    init.body = formBody;
  } else if (jsonBody) {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(jsonBody);
  }
  const res = await fetch(url, init);
  const ct = res.headers.get("content-type") || "";
  const data = ct.includes("application/json") ? await res.json().catch(() => ({})) : await res.text().catch(() => "");
  return NextResponse.json(ct.includes("application/json") ? data : { detail: data }, { status: res.status });
}

export async function GET(_req, { params }) {
  return forward("GET", params.id);
}

export async function PATCH(req, { params }) {
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("multipart/form-data")) {
    const inForm = await req.formData();
    const outForm = new FormData();
    for (const [k, v] of inForm.entries()) outForm.append(k, v);
    return forward("PATCH", params.id, { formBody: outForm });
  }
  const json = await req.json().catch(() => ({}));
  return forward("PATCH", params.id, { jsonBody: json });
}

export async function DELETE(_req, { params }) {
  return forward("DELETE", params.id);
}
