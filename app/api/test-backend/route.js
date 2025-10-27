// Test endpoint to check backend connectivity
import { NextResponse } from "next/server";

const BASE = process.env.BACK_END || "http://13.54.143.251";

export async function GET() {
  console.log(`Testing backend connection to: ${BASE}`);

  try {
    // Test basic connectivity
    const res = await fetch(`${BASE}/api/events/`, {
      method: "GET",
      cache: "no-store",
    });

    console.log(`Backend response status: ${res.status}`);

    if (res.ok) {
      const data = await res.json();
      return NextResponse.json({
        success: true,
        message: "Backend is accessible",
        status: res.status,
        dataCount: data.results ? data.results.length : 0,
        url: `${BASE}/api/events/`,
      });
    } else {
      const errorText = await res.text();
      return NextResponse.json({
        success: false,
        message: "Backend returned error",
        status: res.status,
        error: errorText,
        url: `${BASE}/api/events/`,
      });
    }
  } catch (error) {
    console.error("Backend connection test failed:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to backend",
        error: error.message,
        url: BASE,
      },
      { status: 500 }
    );
  }
}

