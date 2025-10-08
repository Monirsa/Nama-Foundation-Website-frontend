import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FALLBACK_BODY = {
  count: 1,
  results: [
    {
      id: 1,
      title: "Sustainable Development in Education",
      description:
        "Exploring sustainable practices in educational institutions and their long-term impact on communities.",
      author: "Dr. Emma Wilson",
      publication_date: "2024-06-15",
      category: "research",
      tags: ["sustainability", "education", "environment", "community"],
      cover_image: "/img/image.png",
      pdf_file: "/pdfs/sustainable_development_education.pdf",
      status: "DRAFT",
    },
  ],
};

const BASE = (process.env.BACK_END || "").replace(/\/+$/, "");
const HAS_UPSTREAM = Boolean(BASE);
const UPSTREAM = HAS_UPSTREAM ? `${BASE}/api/journals/` : null;

function authHeader(req) {
  const headerAuth = req.headers.get("authorization");
  if (headerAuth && headerAuth.trim()) {
    return { Authorization: headerAuth.trim() };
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

function forwardHeaders(origHeaders, auth) {
  const fwd = new Headers();
  origHeaders.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (["host", "content-length", "connection", "accept-encoding"].includes(lower)) {
      return;
    }
    fwd.set(key, value);
  });
  Object.entries(auth || {}).forEach(([k, v]) => {
    fwd.set(k, v);
  });
  return fwd;
}

export async function GET(req) {
  if (!HAS_UPSTREAM) {
    return NextResponse.json(FALLBACK_BODY, { status: 200 });
  }

  const auth = authHeader(req);
  const url = new URL(req.url);
  const target = UPSTREAM + (url.search || "");

  try {
    const upstream = await fetch(target, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(auth || {}),
      },
      cache: "no-store",
      redirect: "manual",
    });

    return respondFromUpstream(upstream, FALLBACK_BODY);
  } catch (error) {
    console.error("[journals] GET upstream error", error);
    return NextResponse.json(FALLBACK_BODY, { status: 200 });
  }
}

export async function POST(req) {
  const auth = authHeader(req);
  if (!auth) {
    return unauthorized();
  }

  if (!HAS_UPSTREAM) {
    return NextResponse.json(FALLBACK_BODY.results[0], { status: 201 });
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
      // Required when streaming request bodies in Node.js fetch
      init.duplex = "half";
    }

    const upstream = await fetch(UPSTREAM, init);

    return respondFromUpstream(upstream);
  } catch (error) {
    console.error("[journals] POST upstream error", error);
    return NextResponse.json(
      { error: "Upstream unavailable" },
      { status: 502 }
    );
  }
}

export async function PATCH(req) {
  const auth = authHeader(req);
  if (!auth) {
    return unauthorized();
  }

  if (!HAS_UPSTREAM) {
    const body = await req.json().catch(() => ({}));
    return NextResponse.json(
      { ...FALLBACK_BODY.results[0], ...(body || {}) },
      { status: 200 }
    );
  }

  try {
    const url = new URL(req.url);
    let journalId = url.searchParams.get("id")?.trim() || "";

    const rawContentType = req.headers.get("content-type") || "";
    const lowerContentType = rawContentType.toLowerCase();
    const isMultipart = lowerContentType.startsWith("multipart/form-data");

    if (isMultipart) {
      const formData = await req.formData();
      if (!journalId) {
        const formId = formData.get("id");
        if (formId != null) {
          journalId = String(formId).trim();
        }
      }
      if (!journalId) {
        return NextResponse.json(
          { error: "Journal id is required (use ?id= or include it in the payload)." },
          { status: 400 }
        );
      }

      const upstream = await fetch(`${UPSTREAM}${journalId}/`, {
        method: "PATCH",
        headers: {
          ...auth,
        },
        body: formData,
        redirect: "manual",
      });

      return respondFromUpstream(upstream);
    }

    const bodyText = await req.text();
    let payloadText = bodyText;

    if (!lowerContentType || lowerContentType.startsWith("application/json")) {
      let parsed = {};
      if (bodyText) {
        try {
          parsed = JSON.parse(bodyText);
        } catch (error) {
          return NextResponse.json(
            { error: "Invalid JSON payload" },
            { status: 400 }
          );
        }
      }

      if (!journalId) {
        const fromBody =
          parsed.id ??
          parsed.journal_id ??
          parsed.journalId ??
          parsed.journalID ??
          null;
        if (fromBody != null) {
          journalId = String(fromBody).trim();
        }
      }

      payloadText = bodyText && Object.keys(parsed).length
        ? JSON.stringify(parsed)
        : bodyText || "{}";
    }

    if (!journalId) {
      return NextResponse.json(
        { error: "Journal id is required (use ?id= or include it in the payload)." },
        { status: 400 }
      );
    }

    const headers = forwardHeaders(req.headers, auth);

    const upstream = await fetch(`${UPSTREAM}${journalId}/`, {
      method: "PATCH",
      headers,
      body: payloadText,
      redirect: "manual",
    });

    return respondFromUpstream(upstream);
  } catch (error) {
    console.error("[journals] PATCH upstream error", error);
    return NextResponse.json(
      { error: "Upstream unavailable" },
      { status: 502 }
    );
  }
}

