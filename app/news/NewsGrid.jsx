"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faBullhorn, faPlay, faXmark } from "@fortawesome/free-solid-svg-icons";
import { apiClient } from "@/lib/api-client";
import { NEWS_SOURCES, formatNewsDate } from "@/lib/news";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/namafoundation.org",
  // TODO: add NAMA's Instagram profile URL here (not found on the current site)
  instagram: "",
  youtube: "https://www.youtube.com/channel/UC9u-61zhZXdfwBd4W2TXkrg",
};

const ICONS = {
  announcement: faBullhorn,
  facebook: faFacebookF,
  instagram: faInstagram,
  youtube: faYoutube,
};

const FILTERS = [
  { key: "", label: "All" },
  { key: "announcement", label: "Announcements" },
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
];

export function NewsCard({ item, onPlay }) {
  const src = NEWS_SOURCES[item.source] || NEWS_SOURCES.announcement;
  const [open, setOpen] = useState(false);
  const isYouTube = item.source === "youtube" && item.video_url;
  const play = () =>
    onPlay ? onPlay(item) : window.open(item.permalink || item.video_url, "_blank", "noopener");
  const isAnnouncement = item.source === "announcement";
  const caption = item.caption || "";
  const long = caption.length > 260;

  return (
    <article className="nn-card">
      {item.media_url && (
        <div
          className={`nn-media ${isYouTube ? "is-video" : ""}`}
          onClick={isYouTube ? play : undefined}
          role={isYouTube ? "button" : undefined}
          tabIndex={isYouTube ? 0 : undefined}
          onKeyDown={isYouTube ? (e) => e.key === "Enter" && play() : undefined}
          aria-label={isYouTube ? "Play video" : undefined}
        >
          <img src={item.media_url} alt="" loading="lazy" />
          {(isYouTube || item.type === "video") && (
            <span className="nn-play">
              <FontAwesomeIcon icon={faPlay} />
            </span>
          )}
        </div>
      )}
      <div className="nn-body">
        <div className="nn-meta">
          <span className="nn-badge" style={{ background: src.color }}>
            <FontAwesomeIcon icon={ICONS[item.source] || faBullhorn} /> {src.short}
          </span>
          <span className="nn-date">{formatNewsDate(item.posted_at)}</span>
        </div>
        {item.title && <h3 className="nn-title">{item.title}</h3>}
        {caption && (
          <p className={`nn-caption ${open ? "open" : ""}`}>{caption}</p>
        )}
        <div className="nn-foot">
          {long && (
            <button className="nn-more" onClick={() => setOpen((o) => !o)}>
              {open ? "Show less" : "Show more"}
            </button>
          )}
          {item.permalink && (
            <a href={item.permalink} target="_blank" rel="noopener noreferrer" className="nn-link">
              {isAnnouncement ? "Read more" : `View on ${src.label}`} →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export const newsCardStyles = `
  .nn-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 26px;
  }
  .nn-card {
    background: #fff;
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid rgba(221, 186, 58, 0.18);
    box-shadow: 0 14px 40px rgba(18, 18, 53, 0.08);
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .nn-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 50px rgba(18, 18, 53, 0.12);
  }
  .nn-media {
    position: relative;
    aspect-ratio: 16 / 10;
    background: #f4f1e6;
    overflow: hidden;
  }
  .nn-media.is-video {
    cursor: pointer;
  }
  .nn-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  .nn-card:hover .nn-media img {
    transform: scale(1.04);
  }
  .nn-play {
    position: absolute;
    inset: 50% auto auto 50%;
    transform: translate(-50%, -50%);
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: rgba(255, 0, 0, 0.9);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }
  .nn-body {
    padding: 18px 20px 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .nn-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  .nn-badge {
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    padding: 5px 11px;
    border-radius: 999px;
    display: inline-flex;
    gap: 6px;
    align-items: center;
  }
  .nn-date {
    color: #888;
    font-size: 13px;
  }
  .nn-title {
    font-family: var(--font-quicksand);
    font-size: 20px;
    font-weight: 800;
    color: var(--ul-black);
    margin: 0 0 8px;
  }
  .nn-caption {
    color: #444;
    font-size: 15px;
    line-height: 1.6;
    white-space: pre-line;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .nn-caption.open {
    -webkit-line-clamp: unset;
    display: block;
  }
  .nn-foot {
    margin-top: auto;
    padding-top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .nn-more {
    border: 0;
    background: none;
    color: #555;
    font-weight: 700;
    font-size: 14px;
    padding: 0;
    cursor: pointer;
  }
  .nn-link {
    margin-left: auto;
    color: #a6850f;
    font-weight: 800;
    font-size: 14px;
    text-decoration: none;
  }
  .nn-link:hover {
    color: var(--ul-black);
  }
`;

export default function NewsGrid() {
  const [filter, setFilter] = useState("");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [playing, setPlaying] = useState(null);
  const requestId = useRef(0);

  const load = async (nextPage, reset) => {
    const id = ++requestId.current;
    setLoading(true);
    setError(false);
    try {
      const params = new URLSearchParams({ page: String(nextPage) });
      if (filter) params.set("source", filter);
      const res = await apiClient.get(`/news?${params}`);
      if (id !== requestId.current) return; // a newer filter was chosen
      const data = res?.data || {};
      const rows = data.data || [];
      setItems((prev) => {
        if (reset) return rows;
        const seen = new Set(prev.map((i) => i.id));
        return [...prev, ...rows.filter((r) => !seen.has(r.id))];
      });
      setPage(data.current_page || nextPage);
      setLastPage(data.last_page || 1);
    } catch {
      if (id !== requestId.current) return;
      setError(true);
      if (reset) setItems([]);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  useEffect(() => {
    load(1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setPlaying(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: newsCardStyles }} />
      <style jsx>{`
        .nn-filters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-bottom: 40px;
        }
        .nn-chip {
          border: 1px solid rgba(221, 186, 58, 0.45);
          background: #fff;
          color: #121235;
          font-weight: 700;
          font-size: 15px;
          padding: 9px 20px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .nn-chip.active,
        .nn-chip:hover {
          background: var(--ul-primary);
          border-color: var(--ul-primary);
        }
        .nn-center {
          text-align: center;
          margin-top: 40px;
        }
        .nn-load {
          background: var(--ul-primary);
          color: #121235;
          border: 0;
          font-weight: 800;
          padding: 12px 28px;
          border-radius: 999px;
          cursor: pointer;
        }
        .nn-load:disabled {
          opacity: 0.6;
        }
        .nn-empty {
          text-align: center;
          padding: 60px 20px;
          background: #fff;
          border-radius: 22px;
          border: 1px dashed rgba(221, 186, 58, 0.5);
          color: #555;
        }
        .nn-empty a {
          color: #a6850f;
          font-weight: 700;
        }
        .nn-skeleton {
          height: 380px;
          border-radius: 22px;
          background: linear-gradient(90deg, #f3f0e6 25%, #faf8f1 50%, #f3f0e6 75%);
          background-size: 200% 100%;
          animation: nnShimmer 1.4s infinite;
        }
        @keyframes nnShimmer {
          to {
            background-position: -200% 0;
          }
        }
        .nn-modal {
          position: fixed;
          inset: 0;
          background: rgba(10, 10, 30, 0.8);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .nn-modal-inner {
          position: relative;
          width: min(960px, 100%);
          aspect-ratio: 16 / 9;
        }
        .nn-modal iframe {
          width: 100%;
          height: 100%;
          border: 0;
          border-radius: 14px;
        }
        .nn-close {
          position: absolute;
          top: -46px;
          right: 0;
          background: #fff;
          border: 0;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 18px;
        }
      `}</style>

      <div className="nn-filters" role="tablist" aria-label="Filter news">
        {FILTERS.map((f) => (
          <button
            key={f.key || "all"}
            role="tab"
            aria-selected={filter === f.key}
            className={`nn-chip ${filter === f.key ? "active" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && items.length === 0 ? (
        <div className="nn-grid">
          {[0, 1, 2].map((i) => (
            <div key={i} className="nn-skeleton" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="nn-empty">
          {error ? (
            <p>News could not be loaded right now. Please try again later.</p>
          ) : (
            <p>There is no news here yet.</p>
          )}
          <p>
            Follow NAMA Foundation on{" "}
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            {SOCIAL_LINKS.instagram ? (
              <>
                ,{" "}
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              </>
            ) : null}{" "}
            and{" "}
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>.
          </p>
        </div>
      ) : (
        <>
          <div className="nn-grid">
            {items.map((item) => (
              <NewsCard key={item.id} item={item} onPlay={setPlaying} />
            ))}
          </div>
          {page < lastPage && (
            <div className="nn-center">
              <button className="nn-load" disabled={loading} onClick={() => load(page + 1, false)}>
                {loading ? "Loading…" : "Load more"}
              </button>
            </div>
          )}
        </>
      )}

      {playing && (
        <div className="nn-modal" onClick={() => setPlaying(null)} role="dialog" aria-modal="true">
          <div className="nn-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button className="nn-close" onClick={() => setPlaying(null)} aria-label="Close video">
              <FontAwesomeIcon icon={faXmark} />
            </button>
            <iframe
              src={`${playing.video_url}?autoplay=1&rel=0`}
              title={playing.caption?.split("\n")[0] || "NAMA Foundation video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
