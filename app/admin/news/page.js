"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Newspaper,
  Plus,
  RefreshCcw,
  CheckCircle2,
  AlertTriangle,
  CircleSlash,
  Inbox,
} from "lucide-react";
import NewsCard from "./NewsCard";
import {
  NEWS_CHANGED_EVENT,
  NEWS_SOURCES,
  parseApiError,
  timeAgo,
  withAdminToken,
} from "@/lib/news";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
  { key: "removed", label: "Deleted on platform" },
];

export default function AdminNewsPage() {
  const [tab, setTab] = useState("pending");
  const [source, setSource] = useState("");
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [health, setHealth] = useState(null);

  const load = useCallback(async (nextPage = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ status: tab, page: String(nextPage) });
      if (source) params.set("source", source);
      const res = await withAdminToken().get(`/admin/news?${params}`);
      const rows = res?.data?.data || [];
      setItems((prev) => {
        if (nextPage === 1) return rows;
        const seen = new Set(prev.map((i) => i.id));
        return [...prev, ...rows.filter((r) => !seen.has(r.id))];
      });
      setTotal(res?.data?.total || 0);
      setPage(res?.data?.current_page || nextPage);
      setLastPage(res?.data?.last_page || 1);
    } catch (e) {
      toast.error("Could not load news", { description: parseApiError(e).message });
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [tab, source]);

  const loadHealth = useCallback(async () => {
    try {
      const res = await withAdminToken().get("/admin/news/sync-status");
      setHealth(res?.data || null);
    } catch {
      setHealth(null);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    loadHealth();
  }, [loadHealth]);

  const changed = () => window.dispatchEvent(new Event(NEWS_CHANGED_EVENT));

  // When the visible list empties but more are waiting, fetch the next batch.
  useEffect(() => {
    if (!loading && items.length === 0 && total > 0) load(1);
  }, [items.length, total, loading, load]);

  const setStatus = async (item, status) => {
    setBusyId(item.id);
    try {
      await withAdminToken().patch(`/admin/news/${item.id}/status`, { status });
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      setTotal((t) => Math.max(0, t - 1));
      toast.success(
        status === "approved"
          ? "Approved: it is now on the News page"
          : status === "rejected"
          ? "Rejected: it will not be shown"
          : "Moved back to pending"
      );
      changed();
    } catch (e) {
      toast.error("Could not update", { description: parseApiError(e).message });
    } finally {
      setBusyId(null);
    }
  };

  const togglePin = async (item) => {
    setBusyId(item.id);
    try {
      const res = await withAdminToken().patch(`/admin/news/${item.id}/pin`, {});
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, ...res.data } : i)));
      toast.success(res.data.is_pinned ? "Pinned to the top of News" : "Unpinned");
    } catch (e) {
      toast.error("Could not pin", { description: parseApiError(e).message });
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete the announcement "${item.title}"? This cannot be undone.`)) return;
    setBusyId(item.id);
    try {
      await withAdminToken().delete(`/admin/news/${item.id}`);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      toast.success("Announcement deleted");
      changed();
    } catch (e) {
      toast.error("Could not delete", { description: parseApiError(e).message });
    } finally {
      setBusyId(null);
    }
  };

  const checkNow = async () => {
    setSyncing(true);
    try {
      const res = await withAdminToken().post("/admin/news/sync", {});
      const runs = res?.data || {};
      const added = Object.values(runs).reduce((n, r) => n + (r.items_new || 0), 0);
      const failed = Object.entries(runs).filter(([, r]) => !r.ok && r.message !== "Not configured");
      if (failed.length) {
        toast.warning(`${added} new post(s). Some platforms had problems.`, {
          description: failed.map(([s, r]) => `${NEWS_SOURCES[s]?.label}: ${r.message}`).join("\n"),
        });
      } else {
        toast.success(added ? `${added} new post(s) waiting for approval` : "No new posts");
      }
      await Promise.all([load(), loadHealth()]);
      changed();
    } catch (e) {
      toast.error("Check failed", { description: parseApiError(e).message });
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="admin-events-page">
      <style jsx>{`
        .health {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 12px;
          margin: 18px 0;
        }
        .health-item {
          background: #fff;
          border: 1px solid #ece7d6;
          border-radius: 14px;
          padding: 12px 14px;
          font-size: 13px;
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .health-item strong {
          display: block;
          font-size: 14px;
          color: #121235;
        }
        .health-item .err {
          color: #b42318;
          margin-top: 2px;
          word-break: break-word;
        }
        .health-item .muted {
          color: #888;
        }
        .toolbar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
          margin-bottom: 18px;
        }
        .tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          background: #f5f3ec;
          padding: 5px;
          border-radius: 14px;
        }
        .tab {
          border: 0;
          background: transparent;
          padding: 8px 14px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 14px;
          color: #555;
          cursor: pointer;
        }
        .tab.active {
          background: #fff;
          color: #121235;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }
        .tab .count {
          margin-left: 6px;
          background: #ddba3a;
          color: #121235;
          border-radius: 999px;
          padding: 1px 8px;
          font-size: 12px;
        }
        select {
          border: 1px solid #e5e0cf;
          border-radius: 10px;
          padding: 8px 12px;
          background: #fff;
          font-size: 14px;
        }
        .hero-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .hbtn,
        :global(a.hbtn) {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 14px;
          border: 1px solid #e5e0cf;
          background: #fff;
          color: #121235;
          cursor: pointer;
          text-decoration: none;
        }
        .hbtn.primary,
        :global(a.hbtn.primary) {
          background: #ddba3a;
          border-color: #ddba3a;
        }
        .hbtn:disabled {
          opacity: 0.6;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 18px;
        }
        .empty {
          text-align: center;
          padding: 60px 20px;
          color: #777;
          background: #fff;
          border: 1px dashed #e0d9c2;
          border-radius: 18px;
        }
      `}</style>

      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <Newspaper className="h-4 w-4" />
              News
            </div>
            <h1 className="admin-page-title">News &amp; Announcements</h1>
            <p className="admin-page-subtitle">
              New Facebook, Instagram and YouTube posts arrive here every 15
              minutes. Approve the ones that should appear on the website&apos;s
              News page.
            </p>
          </div>
          <div className="hero-actions">
            <button className="hbtn" onClick={checkNow} disabled={syncing}>
              <RefreshCcw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
              {syncing ? "Checking…" : "Check now"}
            </button>
            <Link className="hbtn primary" href="/admin/news/new">
              <Plus className="h-4 w-4" /> New announcement
            </Link>
          </div>
        </div>
      </section>

      {health && (
        <div className="health">
          {Object.entries(health).map(([name, h]) => {
            const label = NEWS_SOURCES[name]?.label || name;
            const Icon = !h.configured ? CircleSlash : h.last_ok === false ? AlertTriangle : CheckCircle2;
            const color = !h.configured ? "#999" : h.last_ok === false ? "#b42318" : "#16a34a";
            return (
              <div className="health-item" key={name}>
                <Icon className="h-5 w-5 shrink-0" style={{ color }} />
                <div>
                  <strong>{label}</strong>
                  {!h.configured ? (
                    <span className="muted">Not set up yet (see the setup guide)</span>
                  ) : (
                    <span className="muted">Last successful check: {timeAgo(h.last_ok_at)}</span>
                  )}
                  {h.configured && h.last_ok === false && h.last_message && (
                    <div className="err">{h.last_message}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="toolbar">
        <div className="tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`tab ${tab === t.key ? "active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
              {tab === t.key && !loading && <span className="count">{total}</span>}
            </button>
          ))}
        </div>
        <select value={source} onChange={(e) => setSource(e.target.value)} aria-label="Filter by source">
          <option value="">All sources</option>
          {Object.entries(NEWS_SOURCES).map(([key, s]) => (
            <option key={key} value={key}>
              {key === "announcement" ? "Announcements" : s.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="empty">Loading…</div>
      ) : items.length === 0 ? (
        <div className="empty">
          <Inbox className="h-8 w-8 mx-auto mb-2" />
          {tab === "pending" ? "Nothing waiting for approval." : "Nothing here yet."}
        </div>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <NewsCard
              key={item.id}
              item={item}
              busy={busyId === item.id}
              onStatus={setStatus}
              onPin={togglePin}
              onDelete={remove}
            />
          ))}
        </div>
      )}

      {!loading && page < lastPage && items.length > 0 && (
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button className="hbtn" onClick={() => load(page + 1)}>
            Load more ({Math.max(0, total - items.length)} more)
          </button>
        </div>
      )}
    </div>
  );
}
