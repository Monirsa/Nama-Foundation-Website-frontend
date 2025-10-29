"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { apiClient } from "@/lib/api-client";

export default function VolunteerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await apiClient.get(`/volunteers/${id}`);
    setItem(data);
    setLoading(false);
  };

  useEffect(() => {
    if (id) load();
  }, [id]);

  const updateStatus = async (status) => {
    await apiClient.put(`/volunteers/${id}`, { status });
    await load();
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
        <div>
          <h1 className="text-2xl font-bold">
            {item.first_name} {item.last_name}
          </h1>
          <div className="mt-1">
            <StatusBadge status={item.status || "PENDING"} />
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
        <Field label="Phone" value={item.phone_number} />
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
            Array.isArray(item.availability_days)
              ? item.availability_days.join(", ")
              : item.availability_days
          }
        />
        <Field
          label="Availability Times"
          value={
            Array.isArray(item.availability_times)
              ? item.availability_times.join(", ")
              : item.availability_times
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
        <Field label="Skills" value={item.skills_description} />
        <Field label="Motivation" value={item.motivation} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Experience</h2>
        <Field label="Organization 1" value={item.experience_1_name} />
        <Field label="Role 1" value={item.experience_1_role} />
        <Field label="Duration 1" value={item.experience_1_duration} />
        <Field
          label="Experience 2"
          value={item?.additional_experience?.experience_2 || item.experience_2}
        />
        <Field label="Experience 3" value={item.experience_3} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Education</h2>
        <Field label="Level 1" value={item.education_level_1} />
        <Field label="Program 1" value={item.program_1} />
        <Field
          label="Level 2"
          value={item?.additional_education?.education_2 || item.education_2}
        />
        <Field
          label="Program 2"
          value={item?.additional_education?.program_2 || item.program_2}
        />
        <Field label="Level 3" value={item.education_3} />
        <Field label="Program 3" value={item.program_3} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Emergency & References</h2>
        <Field label="Emergency Name" value={item.emergency_name} />
        <Field
          label="Emergency Relationship"
          value={item.emergency_relationship}
        />
        <Field label="Emergency Phone" value={item.emergency_phone} />
        <Field label="Reference 1 Name" value={item.reference_1_name} />
        <Field label="Reference 1 Contact" value={item.reference_1_contact} />
        <Field label="Reference 2 Name" value={item.reference_2_name} />
        <Field label="Reference 2 Contact" value={item.reference_2_contact} />
      </div>

      <div className="rounded-lg border p-4 bg-card">
        <h2 className="font-semibold mb-2">Other</h2>
        <Field
          label="Has Medical Condition"
          value={String(item.has_medical_condition)}
        />
        <Field label="Condition Details" value={item.condition_details} />
        <Field label="Agreed To Terms" value={String(item.agreed_to_terms)} />
        <Field
          label="CV"
          value={
            item.cv ? (
              <a className="text-primary" href={item.cv} target="_blank">
                Download
              </a>
            ) : (
              "—"
            )
          }
        />
        <Field
          label="Resume"
          value={
            item.resume ? (
              <a className="text-primary" href={item.resume} target="_blank">
                Download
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
