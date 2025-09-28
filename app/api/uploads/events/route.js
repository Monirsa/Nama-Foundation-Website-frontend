// app/api/uploads/events/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const coverFile = formData.get("cover");
    const galleryFiles = formData.getAll("gallery");

    const uploadedUrls = {
      coverUrl: undefined,
      galleryUrls: [],
    };

    // Simulate cover image upload
    if (coverFile && coverFile instanceof File) {
      // In a real app, you'd upload coverFile to storage and get a URL
      uploadedUrls.coverUrl = `/uploads/events/${coverFile.name}`;
    }

    // Simulate gallery images upload
    if (galleryFiles.length > 0) {
      uploadedUrls.galleryUrls = galleryFiles.map((file) => {
        if (file instanceof File) {
          // In a real app, you'd upload each gallery file and get a URL
          return `/uploads/events/${file.name}`;
        }
        return undefined;
      }).filter(Boolean);
    }

    return NextResponse.json(uploadedUrls, { status: 200 });
  } catch (e) {
    console.error("Error handling image upload:", e);
    return NextResponse.json({ error: "Failed to upload images", details: String(e) }, { status: 500 });
  }
}
