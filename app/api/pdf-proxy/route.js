export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const pdfUrl = searchParams.get("url");

    if (!pdfUrl) {
      return new Response("Missing PDF URL", { status: 400 });
    }

    const decodedUrl = decodeURIComponent(pdfUrl);
    const targetUrl = new URL(decodedUrl);

    const allowedHosts = [
      "api.namafoundation.org",
      "test.namafoundation.org",
      "namafoundation.org",
      "www.namafoundation.org",
    ];
    if (process.env.NEXT_PUBLIC_BACK_END) {
      allowedHosts.push(new URL(process.env.NEXT_PUBLIC_BACK_END).hostname);
    }

    if (!allowedHosts.includes(targetUrl.hostname)) {
      return new Response("PDF host not allowed", { status: 403 });
    }

    const pdfResponse = await fetch(decodedUrl, {
      method: "GET",
      headers: {
        Accept: "application/pdf,*/*",
      },
      cache: "no-store",
    });

    if (!pdfResponse.ok) {
      return new Response(`Failed to fetch PDF: ${pdfResponse.status}`, {
        status: pdfResponse.status,
      });
    }

    const contentType =
      pdfResponse.headers.get("content-type") || "application/pdf";

    const contentLength = pdfResponse.headers.get("content-length");

    const headers = new Headers();

    headers.set("Content-Type", contentType);
    headers.set("Content-Disposition", "inline");
    headers.set("Cache-Control", "no-store");
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type, Range");
    headers.set("Accept-Ranges", "bytes");

    if (contentLength) {
      headers.set("Content-Length", contentLength);
    }

    return new Response(pdfResponse.body, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error("PDF proxy error:", error);

    return new Response("PDF proxy error", {
      status: 500,
    });
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Range",
    },
  });
}