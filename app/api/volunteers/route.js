// app/api/volunteers/route.js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = process.env.BACK_END || "http://3.107.236.25";
const UPSTREAM = `${BASE.replace(/\/+$/, "")}/api/volunteers/`;

// ---------- helpers ----------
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
function toBool(v) {
  if (typeof v === "boolean") return v;
  const s = String(v ?? "").trim().toLowerCase();
  return s === "true" || s === "1" || s === "yes";
}
function maybeParseJSON(v) {
  const s = String(v ?? "").trim();
  if (!s) return s;
  const first = s[0], last = s[s.length - 1];
  if ((first === "{" && last === "}") || (first === "[" && last === "]")) {
    try { return JSON.parse(s); } catch { /* fallthrough */ }
  }
  return s;
}
async function fileToBase64(file) {
  if (!(file instanceof File)) return null;
  const buf = Buffer.from(await file.arrayBuffer());
  return buf.toString("base64");
}
async function formDataToJSON(fd) {
  const out = {};
  for (const [k, v] of fd.entries()) {
    if (v instanceof File) continue;
    const parsed = maybeParseJSON(v);
    if (k in out) {
      if (Array.isArray(out[k])) out[k].push(parsed);
      else out[k] = [out[k], parsed];
    } else {
      out[k] = parsed;
    }
  }
  // normalize booleans (safety)
  if ("agreed_to_terms" in out) out.agreed_to_terms = toBool(out.agreed_to_terms);
  if ("has_medical_condition" in out) out.has_medical_condition = toBool(out.has_medical_condition);

  // map UI aliases if present
  const alias = {
    firstName:"first_name", lastName:"last_name", phone:"phone_number", dob:"date_of_birth",
    address1:"address_line_1", address2:"address_line_2", zip:"zip_code",
    educationLevel1:"education_level_1", educationLevel2:"education_level_2", educationLevel3:"education_level_3",
    program1:"program_1", program2:"program_2", program3:"program_3",
    emergencyName:"emergency_name", relationship:"emergency_relationship", emergencyPhone:"emergency_phone",
    referenceName1:"reference_1_name", referenceContact1:"reference_1_contact",
    referenceName2:"reference_2_name", referenceContact2:"reference_2_contact",
    skills:"skills_description",
  };
  for (const [k, v] of Object.entries(alias)) {
    if (k in out && !(v in out)) { out[v] = out[k]; delete out[k]; }
  }

  // ensure arrays
  const toArray = (x) => (Array.isArray(x) ? x.map(String) : x != null ? [String(x)] : []);
  if ("availability_days" in out) out.availability_days = toArray(out.availability_days);
  if ("availability_times" in out) out.availability_times = toArray(out.availability_times);
  if ("interests" in out) out.interests = toArray(out.interests);
  if ("days" in out && !("availability_days" in out)) out.availability_days = toArray(out.days);
  if ("preferredTime" in out && !("availability_times" in out)) out.availability_times = toArray(out.preferredTime);

  // files → base64
  const cv = fd.get("cv");
  const resume = fd.get("resume");
  if (cv instanceof File && cv.size > 0) {
    out.cv_base64 = await fileToBase64(cv);
    out.cv_filename = cv.name;
    out.cv_mime = cv.type || "application/octet-stream";
  }
  if (resume instanceof File && resume.size > 0) {
    out.resume_base64 = await fileToBase64(resume);
    out.resume_filename = resume.name;
    out.resume_mime = resume.type || "application/octet-stream";
  }
  return out;
}

// ---------- GET (admin/auth required) ----------
export async function GET(req) {
  const auth = authHeader();
  if (!auth) return unauthorized();

  const url = new URL(req.url);
  const target = UPSTREAM + (url.search || "");
  const upstream = await fetch(target, {
    cache: "no-store",
    redirect: "manual",
    headers: { ...auth },
  });

  const ct = upstream.headers.get("content-type") || "";
  const body = await upstream.text().catch(() => "");
  return new NextResponse(body, {
    status: upstream.status,
    headers: { "content-type": ct || "text/plain" },
  });
}

// ---------- POST (always deliver JSON upstream) ----------
export async function POST(req) {
  try {
    const ct = (req.headers.get("content-type") || "").toLowerCase();

    // Clone and sanitize headers (do not forward hop-by-hop headers)
    const fwd = new Headers();
    req.headers.forEach((v, k) => {
      const key = k.toLowerCase();
      if (["host","content-length","connection","accept-encoding"].includes(key)) return;
      fwd.set(k, v);
    });

    let body;
    if (ct.startsWith("multipart/form-data")) {
      // forward raw stream (keeps boundary + filenames)
      body = req.body;
    } else if (ct.startsWith("application/json")) {
      // ensure valid json string body
      const text = await req.text();
      fwd.set("content-type", "application/json");
      fwd.set("accept", "application/json");
      body = text;
    } else {
      // any other content-types – just pass through
      body = req.body;
    }

    const upstream = await fetch(UPSTREAM, {
      method: "POST",
      headers: fwd,
      body,
      redirect: "manual",
      // @ts-ignore - required for streamed request bodies in Node fetch
      duplex: "half",
    });

    const respCT = upstream.headers.get("content-type") || "application/json";
    const payload = await upstream.text().catch(() => "");
    return new NextResponse(payload, { status: upstream.status, headers: { "content-type": respCT } });
  } catch (e) {
    return NextResponse.json({ detail: "Proxy error", error: String(e) }, { status: 500 });
  }
}