"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";
import { NewsCard, newsCardStyles } from "../news/NewsGrid";

/** Home page strip: the 3 newest approved news items. Hidden when there are none. */
export function LatestNews() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    apiClient
      .get("/news?limit=3")
      .then((res) => setItems(res?.data?.data || []))
      .catch(() => setItems([]));
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="nama-latest-news">
      <style dangerouslySetInnerHTML={{ __html: newsCardStyles }} />
      <style jsx>{`
        .nama-latest-news {
          background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
          padding: clamp(70px, 7vw, 120px) 0;
        }
        .head {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          margin-bottom: clamp(30px, 3.5vw, 50px);
        }
        .sub {
          display: inline-block;
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(221, 186, 58, 0.13);
          color: #121235;
          font-weight: 800;
          font-size: 14px;
          margin-bottom: 14px;
          font-family: var(--font-quicksand);
        }
        h2 {
          font-family: var(--font-quicksand);
          font-size: clamp(32px, 3vw, 56px);
          font-weight: 900;
          color: var(--ul-black);
          margin: 0;
        }
        :global(a.nama-latest-all) {
          background: var(--ul-primary);
          color: #121235;
          font-weight: 800;
          padding: 12px 24px;
          border-radius: 999px;
          text-decoration: none;
          white-space: nowrap;
        }
        :global(a.nama-latest-all:hover) {
          background: var(--ul-secondary);
          color: #121235;
        }
      `}</style>
      <div className="ul-container">
        <div className="head">
          <div>
            <span className="sub">Latest News</span>
            <h2>News &amp; Announcements</h2>
          </div>
          <Link href="/news" className="nama-latest-all">
            See all news →
          </Link>
        </div>
        <div className="nn-grid">
          {items.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
