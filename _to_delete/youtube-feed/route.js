// Latest videos from NAMA Foundation's YouTube channel, read from YouTube's
// public RSS feed (no API key needed). Cached for one hour.
export const revalidate = 3600;

const CHANNEL_ID =
  process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || "UC9u-61zhZXdfwBd4W2TXkrg";

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].trim() : "";
};

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const limit = Math.min(Number(searchParams.get("limit")) || 3, 15);

  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error(`YouTube feed returned ${res.status}`);

    const xml = await res.text();
    const entries = xml.split("<entry>").slice(1, limit + 1);

    const videos = entries.map((entry) => {
      const id = pick(entry, "yt:videoId");
      return {
        id,
        title: decode(pick(entry, "title")),
        published: pick(entry, "published"),
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    });

    return Response.json({ success: true, channelId: CHANNEL_ID, videos });
  } catch (err) {
    console.error("YouTube feed error:", err);
    return Response.json(
      { success: false, channelId: CHANNEL_ID, videos: [] },
      { status: 502 }
    );
  }
}
