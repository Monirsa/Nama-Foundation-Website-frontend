"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const REQUEST_STATUSES = ["PENDING", "IN_PROGRESS", "RESOLVED", "CLOSED"];
const EMAIL_STATUSES   = ["PENDING", "SENT", "FAILED", "NOT_REQUIRED"];

export default function SupportDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const res = await fetch(`/api/support/${id}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setItem(data);
    } catch (e) {
      console.error(e);
      setItem(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function updateFields(fields) {
    try {
      setSaving(true);
      const res = await fetch(`/api/support/${id}`, {
        method: "PATCH", // change to "PUT" if your backend requires it
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await load();
    } catch (e) {
      console.error(e);
      alert(`Update failed: ${String(e?.message || e)}`);
    } finally {
      setSaving(false);
    }
  }

  // ✔ derive this BEFORE any early return (no hook needed)
  const submittedAt = item?.timestamp
    ? (() => {
        const d = new Date(item.timestamp);
        return isNaN(d) ? "—" : d.toLocaleString();
      })()
    : "—";

  if (loading) return <div className="p-6">Loading…</div>;
  if (!item)   return <div className="p-6">Not found</div>;

  const Field = ({ label, value, children }) => (
    <div className="grid grid-cols-3 gap-2 py-1">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="col-span-2">{children ?? (value ?? "—")}</div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{item.subject || "Support Request"}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={item.status_of_request || "PENDING"} />
            <StatusBadge status={item.email_status || "PENDING"} />
            <span className="text-sm text-muted-foreground">
              Submitted: {submittedAt}
              {Number.isFinite(item?.days_since_submitted) && ` • ${item.days_since_submitted} day(s) ago`}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Back</Button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="rounded-lg border p-4 bg-card space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="text-xs mb-1 opacity-70">Request Status</div>
            <Select
              value={item.status_of_request || "PENDING"}
              onValueChange={(v) => updateFields({ status_of_request: v })}
              disabled={saving}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {REQUEST_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>{s.replaceAll("_", " ")}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <div className="text-xs mb-1 opacity-70">Email Status</div>
            <Select
              value={item.email_status || "PENDING"}
              onValueChange={(v) => updateFields({ email_status: v })}
              disabled={saving}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select email status" />
              </SelectTrigger>
              <SelectContent>
                {EMAIL_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>{s.replaceAll("_", " ")}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Requester */}
      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Requester</h2>
        <Field label="Name" value={item.name} />
        <Field label="Email">
          {item.email_address ? (
            <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${item.email_address}`}>
              {item.email_address}
            </a>
          ) : "—"}
        </Field>
      </div>

      {/* Message */}
      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Message</h2>
        <Field label="Subject" value={item.subject} />
        <Field label="Body">
          <div className="whitespace-pre-wrap">{item.message || "—"}</div>
        </Field>
      </div>
    </div>
  );
}
