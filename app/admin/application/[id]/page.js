"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Mail,
  Phone,
  MapPin,
  User,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  FileText,
  Calendar,
  Languages,
  Clock,
  Download,
  AlertCircle,
} from "lucide-react";

export default function VolunteerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();

  const id = params?.id;

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);

  const load = async () => {
    setLoading(true);

    try {
      const payload = await apiClient.get(`/admin/applications/${id}`);
      setItem(payload?.data || null);
    } catch (e) {
      toast({
        title: "Failed to load application",
        description: String(e?.message || e),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = authService?.getStoredToken
      ? authService.getStoredToken()
      : typeof window !== "undefined"
      ? window.localStorage.getItem("access_token")
      : null;

    if (!token) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }

      return;
    }

    apiClient.setToken(token);

    if (id) {
      load();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateStatus = async (status) => {
    try {
      setStatusLoading(true);

      const normalized = String(status || "").toUpperCase();

      const url =
        normalized === "APPROVED"
          ? `/admin/applications/${id}/approve`
          : normalized === "REJECTED"
          ? `/admin/applications/${id}/reject`
          : null;

      if (!url) {
        throw new Error("Unknown status action");
      }

      await apiClient.patch(url, {});
      await load();

      toast({
        title: "Status updated",
        description: `Application ${normalized.toLowerCase()}.`,
      });
    } catch (e) {
      toast({
        title: "Update failed",
        description: String(e?.message || e),
        variant: "destructive",
      });
    } finally {
      setStatusLoading(false);
    }
  };

  const formatValue = (value) => {
    if (value === null || value === undefined || value === "") return "—";

    if (Array.isArray(value)) {
      return value.length ? value.join(", ") : "—";
    }

    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }

    return value;
  };

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const fullName =
    item && `${item.first_name || ""} ${item.last_name || ""}`.trim();

  const initials = fullName ? fullName.charAt(0).toUpperCase() : "A";

  const Field = ({ label, value, full = false }) => (
    <div className={full ? "admin-detail-field full" : "admin-detail-field"}>
      <span>{label}</span>
      <strong>{formatValue(value)}</strong>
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
    return <div className="admin-loading-state">Loading application...</div>;
  }

  if (!item) {
    return (
      <div className="admin-empty-state">
        <div className="admin-empty-icon">
          <AlertCircle className="h-8 w-8" />
        </div>

        <h3>Application not found</h3>
        <p>The application may have been removed or is unavailable.</p>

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

          <StatusBadge status={(item.status || "pending").toUpperCase()} />
        </div>

        <div className="admin-detail-hero-content">
          <div className="admin-detail-profile">
            <div className="admin-detail-avatar">{initials}</div>

            <div>
              <div className="admin-eyebrow">
                <User className="h-4 w-4" />
                Application Details
              </div>

              <h1 className="admin-page-title">{fullName || "Applicant"}</h1>

              <p className="admin-page-subtitle">
                Review applicant information, contact details, profile,
                education, and emergency references.
              </p>
            </div>
          </div>

          <div className="admin-detail-actions">
            <Button
              onClick={() => updateStatus("APPROVED")}
              disabled={statusLoading}
              className="admin-detail-approve-btn"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>

            <Button
              onClick={() => updateStatus("REJECTED")}
              disabled={statusLoading}
              className="admin-detail-reject-btn"
            >
              <XCircle className="mr-2 h-4 w-4" />
              Reject
            </Button>
          </div>
        </div>
      </section>

      <section className="admin-detail-summary-grid">
        <div className="admin-detail-summary-card">
          <Mail className="h-5 w-5" />
          <span>Email</span>
          <strong>{formatValue(item.email)}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <Phone className="h-5 w-5" />
          <span>Phone</span>
          <strong>{formatValue(item.phone)}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <MapPin className="h-5 w-5" />
          <span>Location</span>
          <strong>
            {formatValue([item.city, item.country].filter(Boolean).join(", "))}
          </strong>
        </div>

        <div className="admin-detail-summary-card">
          <Calendar className="h-5 w-5" />
          <span>Date of Birth</span>
          <strong>{formatDate(item.date_of_birth)}</strong>
        </div>
      </section>

      <div className="admin-detail-sections">
        <Section title="Contact Information" icon={Mail}>
          <Field label="Email" value={item.email} />
          <Field label="Phone" value={item.phone} />
          <Field label="Nationality" value={item.nationality} />
          <Field label="Date of Birth" value={formatDate(item.date_of_birth)} />
        </Section>

        <Section title="Address" icon={MapPin}>
          <Field label="Address 1" value={item.address_line_1} full />
          <Field label="Address 2" value={item.address_line_2} full />
          <Field label="City" value={item.city} />
          <Field label="State" value={item.state} />
          <Field label="Zip Code" value={item.zip_code} />
          <Field label="Country" value={item.country} />
        </Section>

        <Section title="Profile" icon={User}>
          <Field label="Languages" value={item.languages} />
          <Field label="Availability Days" value={item.available_days} />
          <Field label="Availability Times" value={item.available_times} />
          <Field label="Interests" value={item.interests} />
          <Field label="Skills" value={item.skills_experience} full />
          <Field label="Motivation" value={item.motivation} full />
        </Section>

        <Section title="Education" icon={GraduationCap}>
          <Field label="Education Level" value={item.education_level} />
          <Field label="Program / Major" value={item.program_major} />
        </Section>

        <Section title="Emergency & References" icon={HeartHandshake}>
          <Field label="Emergency Name" value={item.emergency_name} />
          <Field
            label="Emergency Relationship"
            value={item.emergency_relationship}
          />
          <Field label="Emergency Phone" value={item.emergency_phone} />
          <Field label="Reference Name" value={item.reference_name} />
          <Field label="Reference Contact" value={item.reference_contact} />
        </Section>

        <Section title="Other Information" icon={ShieldCheck}>
          <Field
            label="Has Medical Condition"
            value={Boolean(item.has_medical_condition)}
          />
          <Field label="Condition Details" value={item.condition_details} full />
          <Field
            label="Agreed To Terms"
            value={Boolean(item.agrees_to_terms)}
          />

          <div className="admin-detail-field">
            <span>Resume</span>

            {item.resume_url ? (
              <a
                className="admin-detail-download-link"
                href={item.resume_url}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            ) : (
              <strong>—</strong>
            )}
          </div>
        </Section>
      </div>
    </div>
  );
}