// app/api/support/route.js
export const runtime = "nodejs"; // ensure server runtime

const BACKEND = process.env.BACKEND_BASE_URL || "http://3.107.236.25"; // change if needed
const TARGET = `${BACKEND}/api/support/`; // DRF usually prefers trailing slash

export async function POST(request) {
  try {
    const payload = await request.json();

    const res = await fetch(TARGET, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Server-to-server: no CORS issues
      body: JSON.stringify(payload),
    });

    // Pass through the backend response (body + status)
    const text = await res.text();
    // Try JSON first
    try {
      const json = JSON.parse(text);
      return new Response(JSON.stringify(json), {
        status: res.status,
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      // Fallback to text
      return new Response(text, { status: res.status });
    }
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Proxy error", detail: String(err?.message || err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
