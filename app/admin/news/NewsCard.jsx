"use client";

import Link from "next/link";
import {
  Check,
  X,
  Pin,
  PinOff,
  RotateCcw,
  ExternalLink,
  Pencil,
  Trash2,
  Copy,
  Play,
} from "lucide-react";
import { NEWS_SOURCES, formatNewsDate } from "@/lib/news";

export default function NewsCard({ item, busy, onStatus, onPin, onDelete }) {
  const src = NEWS_SOURCES[item.source] || NEWS_SOURCES.announcement;
  const isAnnouncement = item.source === "announcement";
  const removed = Boolean(item.removed_at);

  return (
    <article className={`news-admin-card ${removed ? "is-removed" : ""}`}>
      <style jsx>{`
        .news-admin-card {
          background: #fff;
          border: 1px solid #ece7d6;
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 6px 20px rgba(18, 18, 53, 0.06);
        }
        .news-admin-card.is-removed {
          opacity: 0.7;
        }
        .media {
          position: relative;
          aspect-ratio: 16 / 10;
          background: #f4f1e6;
        }
        .media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .media .no-img {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9a9583;
          font-size: 13px;
        }
        .play {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          pointer-events: none;
        }
        .play span {
          background: rgba(0, 0, 0, 0.55);
          border-radius: 999px;
          padding: 10px;
          display: inline-flex;
        }
        .badge {
          position: absolute;
          top: 10px;
          left: 10px;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .pinned {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #121235;
          color: #fff;
          font-size: 11px;
          padding: 4px 8px;
          border-radius: 999px;
          display: inline-flex;
          gap: 4px;
          align-items: center;
        }
        .body {
          padding: 14px 16px 6px;
          flex: 1;
        }
        .title {
          font-weight: 800;
          font-size: 16px;
          margin: 0 0 6px;
          color: #121235;
        }
        .caption {
          font-size: 14px;
          color: #444;
          white-space: pre-line;
          display: -webkit-box;
          -webkit-line-clamp: 5;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin: 0;
        }
        .meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #888;
          margin-top: 10px;
        }
        .meta a {
          color: #8a6d12;
          display: inline-flex;
          gap: 4px;
          align-items: center;
          text-decoration: none;
        }
        .note {
          margin-top: 10px;
          font-size: 12px;
          border-radius: 10px;
          padding: 8px 10px;
          display: flex;
          gap: 6px;
          align-items: flex-start;
        }
        .note.dup {
          background: #fff7e0;
          color: #7a5b00;
        }
        .note.gone {
          background: #fdecec;
          color: #9b1c1c;
        }
        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 12px 16px 16px;
          border-top: 1px solid #f1eddf;
          margin-top: 10px;
        }
        .btn,
        :global(a.news-card-btn) {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          border-radius: 10px;
          padding: 7px 11px;
          font-size: 13px;
          font-weight: 700;
          border: 1px solid transparent;
          cursor: pointer;
          background: #f5f3ec;
          color: #333;
          text-decoration: none;
        }
        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .approve {
          background: #16a34a;
          color: #fff;
        }
        .reject {
          background: #fff;
          border-color: #f0c2c2;
          color: #b42318;
        }
        .danger {
          color: #b42318;
        }
      `}</style>

      <div className="media">
        {item.media_url ? (
          <img src={item.media_url} alt="" loading="lazy" />
        ) : (
          <div className="no-img">No image</div>
        )}
        {item.type === "video" && item.media_url && (
          <div className="play">
            <span>
              <Play className="h-5 w-5" />
            </span>
          </div>
        )}
        <span className="badge" style={{ background: src.color }}>
          {src.label}
        </span>
        {item.is_pinned && (
          <span className="pinned">
            <Pin className="h-3 w-3" /> Pinned
          </span>
        )}
      </div>

      <div className="body">
        {item.title && <h3 className="title">{item.title}</h3>}
        <p className="caption">{item.caption || <em>No caption</em>}</p>

        <div className="meta">
          <span>{formatNewsDate(item.posted_at)}</span>
          {item.permalink && (
            <a href={item.permalink} target="_blank" rel="noopener noreferrer">
              {isAnnouncement ? "Link" : "View original"}
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        {item.duplicate_of && (
          <div className="note dup">
            <Copy className="h-4 w-4 shrink-0" />
            <span>
              Possible duplicate of a{" "}
              {NEWS_SOURCES[item.duplicate_of.source]?.label} post from{" "}
              {formatNewsDate(item.duplicate_of.posted_at)}. You may only need
              one of them.
            </span>
          </div>
        )}
        {removed && (
          <div className="note gone">
            <Trash2 className="h-4 w-4 shrink-0" />
            <span>
              Deleted on {src.label}, so it is hidden from the website.
            </span>
          </div>
        )}
      </div>

      <div className="actions">
        {item.status !== "approved" && !removed && (
          <button className="btn approve" disabled={busy} onClick={() => onStatus(item, "approved")}>
            <Check className="h-4 w-4" /> Approve
          </button>
        )}
        {item.status !== "rejected" && !removed && (
          <button className="btn reject" disabled={busy} onClick={() => onStatus(item, "rejected")}>
            <X className="h-4 w-4" /> Reject
          </button>
        )}
        {item.status === "approved" && !removed && (
          <button className="btn" disabled={busy} onClick={() => onPin(item)}>
            {item.is_pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
            {item.is_pinned ? "Unpin" : "Pin to top"}
          </button>
        )}
        {item.status !== "pending" && !removed && (
          <button className="btn" disabled={busy} onClick={() => onStatus(item, "pending")}>
            <RotateCcw className="h-4 w-4" /> Back to pending
          </button>
        )}
        {isAnnouncement && (
          <>
            <Link className="btn news-card-btn" href={`/admin/news/${item.id}`}>
              <Pencil className="h-4 w-4" /> Edit
            </Link>
            <button className="btn danger" disabled={busy} onClick={() => onDelete(item)}>
              <Trash2 className="h-4 w-4" /> Delete
            </button>
          </>
        )}
      </div>
    </article>
  );
}
