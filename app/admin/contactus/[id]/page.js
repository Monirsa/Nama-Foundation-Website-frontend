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
import {
  ArrowLeft,
  Mail,
  User,
  MessageSquare,
  Calendar,
  Clock,
  Send,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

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
    if (id) {
      load();
    }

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

  const formatDateTime = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    return isNaN(date.getTime())
      ? "—"
      : date.toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        });
  };

  const getDaysSince = (value) => {
    if (!value) return "—";

    const created = new Date(value);

    if (isNaN(created.getTime())) return "—";

    const now = new Date();
    const diffTime = Math.abs(now - created);

    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const submittedAt = formatDateTime(item?.created_at);
  const repliedAt = formatDateTime(item?.replied_at);
  const initials = (item?.name || "U").charAt(0).toUpperCase();

  const Field = ({ label, value, children, full = false }) => (
    <div className={full ? "admin-detail-field full" : "admin-detail-field"}>
      <span>{label}</span>
      <strong>{children ?? value ?? "—"}</strong>
    </div>
  );

  const Section = ({ title, icon: Icon, children }) => (
    <section className="admin-detail-card">
      <div className="admin-detail-card-header">
        <div className="admin-detail-card-icon">
          <Icon className="h-5 w-5" />
        </div>

        <h2>{title}</h2>
      </div>

      <div className="admin-detail-grid">{children}</div>
    </section>
  );

  if (loading) {
    return <div className="admin-loading-state">Loading contact request...</div>;
  }

  if (!item) {
    return (
      <div className="admin-empty-state">
        <div className="admin-empty-icon">
          <AlertCircle className="h-8 w-8" />
        </div>

        <h3>Contact request not found</h3>
        <p>The message may have been deleted or is unavailable.</p>

        <Button onClick={() => router.back()} className="mt-5">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
    );
  }

  return (
    <div className="admin-detail-page">
      <section className="admin-detail-hero">
        <div className="admin-detail-hero-top">
          <Button
            variant="secondary"
            onClick={() => router.back()}
            className="admin-detail-back-btn"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <StatusBadge status={item.status || "new"} />
        </div>

        <div className="admin-detail-hero-content">
          <div className="admin-detail-profile">
            <div className="admin-detail-avatar">{initials}</div>

            <div>
              <div className="admin-eyebrow">
                <Mail className="h-4 w-4" />
                Contact Request Details
              </div>

              <h1 className="admin-page-title">
                {item.subject || "Contact Request"}
              </h1>

              <p className="admin-page-subtitle">
                Review the submitted message, requester information, and update
                the request status.
              </p>
            </div>
          </div>

          <div className="admin-detail-actions">
            <Button
              asChild
              className="admin-detail-approve-btn"
              disabled={!item.email}
            >
              <a href={`mailto:${item.email}`}>
                <Send className="mr-2 h-4 w-4" />
                Reply by Email
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="admin-detail-summary-grid">
        <div className="admin-detail-summary-card">
          <User className="h-5 w-5" />
          <span>Name</span>
          <strong>{item.name || "—"}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <Mail className="h-5 w-5" />
          <span>Email</span>
          <strong>{item.email || "—"}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <Calendar className="h-5 w-5" />
          <span>Submitted</span>
          <strong>{submittedAt}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <Clock className="h-5 w-5" />
          <span>Days Since</span>
          <strong>{getDaysSince(item.created_at)}</strong>
        </div>
      </section>

      <div className="admin-detail-sections">
        <Section title="Quick Actions" icon={ShieldCheck}>
          <div className="admin-detail-field full">
            <span>Request Status</span>

            <Select
              value={item.status || "new"}
              onValueChange={(value) => updateFields({ status: value })}
              disabled={saving}
            >
              <SelectTrigger className="admin-form-select">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>

              <SelectContent>
                {REQUEST_STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Field label="Current Status" value={item.status || "new"} />
          <Field label="Replied At" value={repliedAt} />
        </Section>

        <Section title="Requester" icon={User}>
          <Field label="Name" value={item.name} />

          <div className="admin-detail-field">
            <span>Email</span>

            {item.email ? (
              <a
                href={`mailto:${item.email}`}
                className="admin-detail-download-link"
              >
                <Mail className="h-4 w-4" />
                {item.email}
              </a>
            ) : (
              <strong>—</strong>
            )}
          </div>
        </Section>

        <Section title="Message" icon={MessageSquare}>
          <Field label="Subject" value={item.subject} full />

          <div className="admin-detail-field full">
            <span>Body</span>

            <strong className="admin-contact-body">
              {item.message || "—"}
            </strong>
          </div>
        </Section>
      </div>
    </div>
  );
}