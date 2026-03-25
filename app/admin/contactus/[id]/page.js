"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

const REQUEST_STATUSES = ["new", "replied", "closed"];

export default function ContactRequestDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      setLoading(true);

      const token = authService.getStoredToken();
      if (token) {
        apiClient.setToken(token);
      }

      const response = await apiClient.get(`/admin/contact-requests/${id}`);

      if (response?.success && response?.data) {
        setItem(response.data);
      } else {
        setItem(response || null);
      }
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

      const token = authService.getStoredToken();
      if (token) {
        apiClient.setToken(token);
      }

      await apiClient.put(`/admin/contact-requests/${id}`, {
        status: fields.status ?? item?.status ?? "new",
        admin_reply: fields.admin_reply ?? item?.admin_reply ?? "",
      });

      await load();
    } catch (e) {
      console.error(e);
      alert(`Update failed: ${String(e?.message || e)}`);
    } finally {
      setSaving(false);
    }
  }

  const submittedAt = item?.created_at
    ? (() => {
        const d = new Date(item.created_at);
        return isNaN(d) ? "—" : d.toLocaleString();
      })()
    : "—";

  const repliedAt = item?.replied_at
    ? (() => {
        const d = new Date(item.replied_at);
        return isNaN(d) ? "—" : d.toLocaleString();
      })()
    : "—";

  if (loading) return <div className="p-6">Loading…</div>;
  if (!item) return <div className="p-6">Not found</div>;

  const Field = ({ label, value, children }) => (
    <div className="grid grid-cols-1 gap-2 py-2 sm:grid-cols-3">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="sm:col-span-2 break-words">{children ?? value ?? "—"}</div>
    </div>
  );

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {item.subject || "Contact Request"}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={item.status || "new"} />
            <span className="text-sm text-muted-foreground">
              Submitted: {submittedAt}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            Back
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4 space-y-3">
        <h2 className="font-semibold">Quick Actions</h2>

        <div className="max-w-sm">
          <div className="mb-1 text-xs opacity-70">Request Status</div>
          <Select
            value={item.status || "new"}
            onValueChange={(v) => updateFields({ status: v })}
            disabled={saving}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              {REQUEST_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <h2 className="mb-2 font-semibold">Requester</h2>
        <Field label="Name" value={item.name} />
        <Field label="Email">
          {item.email ? (
            <a
              className="text-primary underline-offset-4 hover:underline"
              href={`mailto:${item.email}`}
            >
              {item.email}
            </a>
          ) : (
            "—"
          )}
        </Field>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <h2 className="mb-2 font-semibold">Message</h2>
        <Field label="Subject" value={item.subject} />
        <Field label="Body">
          <div className="whitespace-pre-wrap">{item.message || "—"}</div>
        </Field>
      </div>

    </div>
  );
}