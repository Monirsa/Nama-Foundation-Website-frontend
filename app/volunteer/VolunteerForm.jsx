"use client";

import React, { useMemo, useState } from "react";

// Hit your Next.js proxy (recommended) or swap to full Django URL.
const API_URL = "/api/volunteers/";

// Optional: centralize common lists
const DAYS = [
  "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"
];
const TIMES = ["Morning", "Afternoon", "Evening"];
const INTERESTS = [
  "Children","Disabled","Old folks","Orphanage","Environment",
  "Technology","Advocacy","Student and Education","Refugee"
];

export default function VolunteerForm() {
  const initialData = useMemo(
    () => ({
      first_name: "",
      last_name: "",
      email: "",
      nationality: "",
      phone_number: "",
      date_of_birth: "", // YYYY-MM-DD
      address_line_1: "",
      address_line_2: "",
      city: "",
      state: "",
      zip_code: "",
      country: "",
      languages: "",
      education_level_1: "",
      program_1: "",
      availability_days: [],          // user picks
      availability_times: [],         // user picks
      interests: [],                  // user picks
      skills_description: "",
      motivation: "",
      emergency_name: "",
      emergency_relationship: "",
      emergency_phone: "",
      reference_1_name: "",
      reference_1_contact: "",
      has_medical_condition: false,
      condition_details: "",
      agreed_to_terms: false,
    }),
    []
  );

  const [formData, setFormData] = useState(initialData);
  const [file, setFile] = useState(null); // PDF file
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ------- Generic handlers -------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleArrayToggle = (field, item) => {
    setFormData((prev) => {
      const set = new Set(prev[field]);
      set.has(item) ? set.delete(item) : set.add(item);
      return { ...prev, [field]: Array.from(set) };
    });
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  // ------- Simple front-end validation -------
  const validate = () => {
    const errors = [];

    // Basic required text fields
    const requiredText = [
      "first_name",
      "last_name",
      "email",
      "phone_number",
      "date_of_birth",
      "country",
    ];
    requiredText.forEach((k) => {
      if (!String(formData[k] || "").trim()) errors.push(`${k} is required`);
    });

    if (!formData.agreed_to_terms) {
      errors.push("You must agree to terms.");
    }

    // Require at least one availability day/time and one interest (customize if not needed)
    if (formData.availability_days.length === 0)
      errors.push("Select at least one availability day.");
    if (formData.availability_times.length === 0)
      errors.push("Select at least one availability time.");
    if (formData.interests.length === 0)
      errors.push("Select at least one interest.");

    // If user says they have a condition, details are required
    if (formData.has_medical_condition && !formData.condition_details.trim()) {
      errors.push("Please provide details for the medical condition.");
    }

    // Require PDF
    if (!file) errors.push("Please upload your PDF (CV/Resume).");
    else if (file.type !== "application/pdf") {
      errors.push("Only PDF files are accepted.");
    }

    return errors;
  };

  // ------- Submit (multipart/form-data) -------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const errors = validate();
    if (errors.length) {
      setMessage("Error: " + errors.join(" | "));
      return;
    }

    setLoading(true);
    try {
      const payload = new FormData();

      // Append all fields
      for (const key in formData) {
        const val = formData[key];
        if (Array.isArray(val)) {
          payload.append(key, JSON.stringify(val)); // DRF JSON parse on server
        } else if (typeof val === "boolean") {
          payload.append(key, val ? "true" : "false");
        } else {
          payload.append(key, val ?? "");
        }
      }

      // Append file under the exact field name your backend expects
      // Adjust "cv" / "resume" to match your DRF serializer
      payload.append("cv", file);

      const res = await fetch(API_URL, {
        method: "POST",
        body: payload,
        // credentials: "include", // enable if you rely on cookies/CSRF behind your Next proxy
      });

      if (res.status === 201) {
        setMessage("Submission successful! ✅");
        setFormData(initialData);
        setFile(null);
      } else {
        const err = await safeJson(res);
        setMessage("Error: " + JSON.stringify(err));
      }
    } catch (err) {
      setMessage("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 760, margin: "auto", padding: 16 }}>
      <h2 style={{ marginBottom: 8 }}>Volunteer Application</h2>
      <p style={{ margin: 0 }}>
        Fill the fields below and upload your <strong>PDF</strong> resume/CV.
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
        {/* Basic Info */}
        <Section title="Personal Information">
          <Row>
            <Input
              label="First Name *"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              required
            />
            <Input
              label="Last Name *"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              required
            />
          </Row>

          <Row>
            <Input
              label="Email *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Phone Number *"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              required
            />
          </Row>

          <Row>
            <Input
              label="Nationality"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
            />
            <Input
              label="Date of Birth *"
              name="date_of_birth"
              type="date"
              value={formData.date_of_birth}
              onChange={handleChange}
              required
            />
          </Row>
        </Section>

        {/* Address */}
        <Section title="Address">
          <Row>
            <Input
              label="Address Line 1"
              name="address_line_1"
              value={formData.address_line_1}
              onChange={handleChange}
            />
            <Input
              label="Address Line 2"
              name="address_line_2"
              value={formData.address_line_2}
              onChange={handleChange}
            />
          </Row>
          <Row>
            <Input label="City" name="city" value={formData.city} onChange={handleChange} />
            <Input label="State" name="state" value={formData.state} onChange={handleChange} />
          </Row>
          <Row>
            <Input
              label="Zip Code"
              name="zip_code"
              value={formData.zip_code}
              onChange={handleChange}
            />
            <Input
              label="Country *"
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
            />
          </Row>
        </Section>

        {/* Education & Languages */}
        <Section title="Education & Languages">
          <Row>
            <Input
              label="Education Level"
              name="education_level_1"
              value={formData.education_level_1}
              onChange={handleChange}
            />
            <Input
              label="Program / Major"
              name="program_1"
              value={formData.program_1}
              onChange={handleChange}
            />
          </Row>
          <Row>
            <Input
              label="Languages (comma separated)"
              name="languages"
              value={formData.languages}
              onChange={handleChange}
              placeholder="e.g., English, Arabic, Malay"
            />
          </Row>
        </Section>

        {/* Availability & Interests */}
        <Section title="Availability & Interests">
          <CheckboxGroup
            label="Days *"
            items={DAYS}
            values={formData.availability_days}
            onToggle={(v) => handleArrayToggle("availability_days", v)}
          />
          <CheckboxGroup
            label="Times *"
            items={TIMES}
            values={formData.availability_times}
            onToggle={(v) => handleArrayToggle("availability_times", v)}
          />
          <CheckboxGroup
            label="Interests *"
            items={INTERESTS}
            values={formData.interests}
            onToggle={(v) => handleArrayToggle("interests", v)}
          />
        </Section>

        {/* Skills & Motivation */}
        <Section title="Skills & Motivation">
          <Textarea
            label="Skills / Experience"
            name="skills_description"
            value={formData.skills_description}
            onChange={handleChange}
            placeholder="Briefly describe your skills and relevant experience"
          />
          <Textarea
            label="Motivation"
            name="motivation"
            value={formData.motivation}
            onChange={handleChange}
            placeholder="Why do you want to volunteer?"
          />
        </Section>

        {/* Emergency & Reference */}
        <Section title="Emergency Contact & Reference">
          <Row>
            <Input
              label="Emergency Name"
              name="emergency_name"
              value={formData.emergency_name}
              onChange={handleChange}
            />
            <Input
              label="Relationship"
              name="emergency_relationship"
              value={formData.emergency_relationship}
              onChange={handleChange}
            />
          </Row>
          <Row>
            <Input
              label="Emergency Phone"
              name="emergency_phone"
              value={formData.emergency_phone}
              onChange={handleChange}
            />
          </Row>
          <Row>
            <Input
              label="Reference Name"
              name="reference_1_name"
              value={formData.reference_1_name}
              onChange={handleChange}
            />
            <Input
              label="Reference Contact"
              name="reference_1_contact"
              value={formData.reference_1_contact}
              onChange={handleChange}
              placeholder="email@domain.com | +60-xxx"
            />
          </Row>
        </Section>

        {/* Health */}
        <Section title="Health">
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              name="has_medical_condition"
              checked={formData.has_medical_condition}
              onChange={handleChange}
            />
            I have a medical condition to declare
          </label>

          {formData.has_medical_condition && (
            <Textarea
              label="Condition Details *"
              name="condition_details"
              value={formData.condition_details}
              onChange={handleChange}
            />
          )}
        </Section>

        {/* File upload & Terms */}
        <Section title="Upload & Consent">
          <div>
            <label style={{ display: "block", marginBottom: 6 }}>
              Resume/CV (PDF only) *
            </label>
            <input type="file" accept="application/pdf" onChange={handleFileChange} />
            {file && (
              <div style={{ fontSize: 12, marginTop: 6 }}>
                Selected: {file.name} ({Math.round(file.size / 1024)} KB)
              </div>
            )}
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
            <input
              type="checkbox"
              name="agreed_to_terms"
              checked={formData.agreed_to_terms}
              onChange={handleChange}
            />
            I agree to the terms and privacy policy *
          </label>
        </Section>

        <button type="submit" disabled={loading} style={{ marginTop: 12 }}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>

      {message && (
        <div
          style={{
            marginTop: 16,
            color: message.startsWith("Error") ? "red" : "green",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

/* ---------- Small presentational helpers ---------- */

function Section({ title, children }) {
  return (
    <fieldset style={{ border: "1px solid #3333", borderRadius: 8, padding: 12, marginTop: 12 }}>
      <legend style={{ padding: "0 6px", fontWeight: 600 }}>{title}</legend>
      {children}
    </fieldset>
  );
}

function Row({ children }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 12,
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <label style={{ display: "grid", gap: 6 }}>
      <span style={{ fontSize: 12, opacity: 0.9 }}>{label}</span>
      <input
        {...props}
        style={{
          padding: "8px 10px",
          border: "1px solid #ccc",
          borderRadius: 6,
          outline: "none",
        }}
      />
    </label>
  );
}

function Textarea({ label, ...props }) {
  return (
    <label style={{ display: "grid", gap: 6, marginTop: 8 }}>
      <span style={{ fontSize: 12, opacity: 0.9 }}>{label}</span>
      <textarea
        {...props}
        rows={4}
        style={{
          padding: "8px 10px",
          border: "1px solid #ccc",
          borderRadius: 6,
          outline: "none",
          resize: "vertical",
        }}
      />
    </label>
  );
}

function CheckboxGroup({ label, items, values, onToggle }) {
  return (
    <div style={{ marginTop: 8, marginBottom: 8 }}>
      <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 6 }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {items.map((it) => {
          const checked = values.includes(it);
          return (
            <label key={it} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(it)}
              />
              {it}
            </label>
          );
        })}
      </div>
    </div>
  );
}

/** Safely parse JSON error bodies (or return plain text) */
async function safeJson(res) {
  try {
    const txt = await res.text();
    return JSON.parse(txt);
  } catch {
    return { status: res.status, statusText: res.statusText };
  }
}
