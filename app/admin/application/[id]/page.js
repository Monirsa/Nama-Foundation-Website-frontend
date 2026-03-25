"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

export default function VolunteerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = params?.id;
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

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
    if (id) load();
  }, [id]);

  const updateStatus = async (status) => {
    try {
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
    }
  };

  if (loading) return <div className="p-6">Loading…</div>;
  if (!item) return <div className="p-6">Not found</div>;

  const Field = ({ label, value }) => (
    <div className="grid grid-cols-3 gap-2 py-1">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="col-span-2">{value ?? "—"}</div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="mb-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            {item.first_name} {item.last_name}
          </h1>
          <div className="mt-1">
            <StatusBadge status={(item.status || "pending").toUpperCase()} />
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => updateStatus("APPROVED")} variant="default">
            Approve
          </Button>
          <Button
            onClick={() => updateStatus("REJECTED")}
            variant="destructive"
          >
            Reject
          </Button>
        </div>
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Contact</h2>
        <Field label="Email" value={item.email} />
        <Field label="Phone" value={item.phone} />
        <Field label="Nationality" value={item.nationality} />
        <Field label="Date of Birth" value={item.date_of_birth} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Address</h2>
        <Field label="Address 1" value={item.address_line_1} />
        <Field label="Address 2" value={item.address_line_2} />
        <Field label="City" value={item.city} />
        <Field label="State" value={item.state} />
        <Field label="Zip Code" value={item.zip_code} />
        <Field label="Country" value={item.country} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Profile</h2>
        <Field
          label="Languages"
          value={
            Array.isArray(item.languages)
              ? item.languages.join(", ")
              : item.languages
          }
        />
        <Field
          label="Availability Days"
          value={
            Array.isArray(item.available_days)
              ? item.available_days.join(", ")
              : item.available_days
          }
        />
        <Field
          label="Availability Times"
          value={
            Array.isArray(item.available_times)
              ? item.available_times.join(", ")
              : item.available_times
          }
        />
        <Field
          label="Interests"
          value={
            Array.isArray(item.interests)
              ? item.interests.join(", ")
              : item.interests
          }
        />
        <Field label="Skills" value={item.skills_experience} />
        <Field label="Motivation" value={item.motivation} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Education</h2>
        <Field label="Education Level" value={item.education_level} />
        <Field label="Program / Major" value={item.program_major} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Emergency & References</h2>
        <Field label="Emergency Name" value={item.emergency_name} />
        <Field
          label="Emergency Relationship"
          value={item.emergency_relationship}
        />
        <Field label="Emergency Phone" value={item.emergency_phone} />
        <Field label="Reference Name" value={item.reference_name} />
        <Field label="Reference Contact" value={item.reference_contact} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Other</h2>
        <Field
          label="Has Medical Condition"
          value={String(item.has_medical_condition)}
        />
        <Field label="Condition Details" value={item.condition_details} />
        <Field label="Agreed To Terms" value={String(item.agrees_to_terms)} />
        <Field
          label="Resume"
          value={
            item.resume_url ? (
              <a
                className="text-primary"
                href={item.resume_url}
                target="_blank"
                rel="noreferrer"
              >
                Download Resume
              </a>
            ) : (
              "—"
            )
          }
        />
      </div>
    </div>
  );
}