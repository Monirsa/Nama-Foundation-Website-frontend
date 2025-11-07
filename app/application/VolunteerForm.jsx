"use client";

import React, { useMemo, useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";

// Centralized option lists (values match backend expectations)
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]; // display capitalized
const TIMES = ["morning", "afternoon", "evening"]; // lowercase per API
const INTERESTS = [
  "education",
  "community",
  "healthcare",
  "environment",
  "technology",
  "research",
  "advocacy",
  "fundraising",
];

export default function VolunteerForm() {
  const initialData = useMemo(
    () => ({
      first_name: "",
      last_name: "",
      email: "",
      nationality: "",
      phone: "",
      date_of_birth: "", // YYYY-MM-DD
      address_line_1: "",
      address_line_2: "",
      city: "",
      state: "",
      zip_code: "",
      country: "",
      languages: "",
      education_level: "",
      program_major: "",
      available_days: [], // user picks
      available_times: [], // user picks
      interests: [], // user picks
      skills_experience: "",
      motivation: "",
      emergency_name: "",
      emergency_relationship: "",
      emergency_phone: "",
      reference_name: "",
      reference_contact: "",
      has_medical_condition: false,
      agrees_to_terms: false,
      application_type: "volunteer",
    }),
    []
  );

  const [formData, setFormData] = useState(initialData);
  const [file, setFile] = useState(null); // PDF file
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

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
      "phone",
      "date_of_birth",
      "country",
    ];
    requiredText.forEach((k) => {
      if (!String(formData[k] || "").trim()) errors.push(`${k} is required`);
    });

    if (!formData.agrees_to_terms) {
      errors.push("You must agree to terms.");
    }

    // Require at least one availability day/time and one interest
    if (formData.available_days.length === 0)
      errors.push("Select at least one available day.");
    if (formData.available_times.length === 0)
      errors.push("Select at least one available time.");
    if (formData.interests.length === 0)
      errors.push("Select at least one interest.");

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

    const errors = validate();
    if (errors.length) {
      toast({
        title: "Validation Error",
        description: errors.join(" | "),
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const payload = new FormData();

      // Map fields to API keys (arrays as JSON strings; booleans as 'true'/'false')
      const apiData = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone,
        application_type: formData.application_type,
        date_of_birth: formData.date_of_birth,
        country: formData.country,
        available_days: formData.available_days,
        available_times: formData.available_times,
        interests: formData.interests,
        agrees_to_terms: formData.agrees_to_terms,
        nationality: formData.nationality,
        address_line_1: formData.address_line_1,
        address_line_2: formData.address_line_2,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zip_code,
        education_level: formData.education_level,
        program_major: formData.program_major,
        languages: formData.languages,
        skills_experience: formData.skills_experience,
        motivation: formData.motivation,
        emergency_name: formData.emergency_name,
        emergency_relationship: formData.emergency_relationship,
        emergency_phone: formData.emergency_phone,
        reference_name: formData.reference_name,
        reference_contact: formData.reference_contact,
        has_medical_condition: formData.has_medical_condition,
      };

      Object.entries(apiData).forEach(([key, val]) => {
        if (Array.isArray(val)) payload.append(key, JSON.stringify(val));
        else if (typeof val === "boolean")
          payload.append(key, val ? "true" : "false");
        else payload.append(key, val ?? "");
      });

      // Resume file
      payload.append("resume", file);

      await apiClient.postFormData("/applications", payload);

      toast({
        title: "Success!",
        description: "Application submitted successfully! ✅",
      });
      setFormData(initialData);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      toast({
        title: "Submission Failed",
        description: String(err?.message || err),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ul-section-spacing">
      <div className="ul-section-heading justify-content-center text-center">
        <div>
          <span className="ul-section-sub-title">Join us</span>
          <h2 className="ul-section-title">Volunteer / Intern Application</h2>
          <p className="ul-section-descr">
            Fill the fields below and upload your PDF resume/CV.
          </p>
        </div>
      </div>

      <div className="ul-inner-contact-container">
        <form className="ul-contact-form ul-form" onSubmit={handleSubmit}>
          {/* Application Type */}
          <Section title="Application Type">
            <div className="form-group">
              <label className="mb-2" style={{ fontSize: 12, opacity: 0.9 }}>
                Application Type *
              </label>
              <div className="d-flex" style={{ gap: 16 }}>
                <label
                  className="d-flex align-items-center"
                  style={{ cursor: "pointer" }}
                >
                  <input
                    type="radio"
                    name="application_type"
                    value="volunteer"
                    checked={formData.application_type === "volunteer"}
                    onChange={handleChange}
                    style={{
                      width: 18,
                      height: 18,
                      marginRight: 8,
                      accentColor: "#ddba3a",
                    }}
                  />
                  <span style={{ fontSize: 14, fontWeight: 500 }}>
                    Volunteer
                  </span>
                </label>
                <label
                  className="d-flex align-items-center"
                  style={{ cursor: "pointer" }}
                >
                  <input
                    type="radio"
                    name="application_type"
                    value="intern"
                    checked={formData.application_type === "intern"}
                    onChange={handleChange}
                    style={{
                      width: 18,
                      height: 18,
                      marginRight: 8,
                      accentColor: "#ddba3a",
                    }}
                  />
                  <span style={{ fontSize: 14, fontWeight: 500 }}>Intern</span>
                </label>
              </div>
            </div>
          </Section>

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
                label="Phone *"
                name="phone"
                value={formData.phone}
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
              <Input
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
              />
              <Input
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
              />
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
                name="education_level"
                value={formData.education_level}
                onChange={handleChange}
              />
              <Input
                label="Program / Major"
                name="program_major"
                value={formData.program_major}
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
              label="Available Days *"
              items={DAYS}
              values={formData.available_days}
              onToggle={(v) => handleArrayToggle("available_days", v)}
            />
            <CheckboxGroup
              label="Available Times *"
              items={TIMES}
              values={formData.available_times}
              onToggle={(v) => handleArrayToggle("available_times", v)}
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
              name="skills_experience"
              value={formData.skills_experience}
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
                name="reference_name"
                value={formData.reference_name}
                onChange={handleChange}
              />
              <Input
                label="Reference Contact"
                name="reference_contact"
                value={formData.reference_contact}
                onChange={handleChange}
                placeholder="email@domain.com | +60-xxx"
              />
            </Row>
          </Section>

          {/* Health */}
          <Section title="Health">
            <div style={{ marginBottom: 16 }}>
              <label
                className="d-flex align-items-start"
                style={{ gap: 12, cursor: "pointer" }}
              >
                <input
                  type="checkbox"
                  name="has_medical_condition"
                  checked={formData.has_medical_condition}
                  onChange={handleChange}
                  style={{
                    width: 18,
                    height: 18,
                    marginTop: 2,
                    accentColor: "#f59e0b",
                  }}
                />
                <span
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#374151" }}
                >
                  I have a medical condition to declare
                </span>
              </label>
            </div>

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
            <div
              style={{
                border: "2px dashed #d1d5db",
                borderRadius: 12,
                padding: 24,
                background: "#f9fafb",
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <div style={{ marginBottom: 12 }}>
                <div
                  style={{ fontSize: 24, color: "#6b7280", marginBottom: 8 }}
                >
                  📄
                </div>
                <label
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#374151",
                    cursor: "pointer",
                  }}
                >
                  Resume/CV (PDF only) *
                </label>
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "#6b7280",
                  marginBottom: 12,
                }}
              >
                Click to browse or drag and drop your PDF file
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              {file && (
                <div
                  style={{
                    fontSize: 14,
                    marginTop: 12,
                    padding: "8px 12px",
                    background: "#d1fae5",
                    color: "#065f46",
                    borderRadius: 8,
                    border: "1px solid #a7f3d0",
                  }}
                >
                  ✅ Selected: {file.name} ({Math.round(file.size / 1024)} KB)
                </div>
              )}
            </div>

            <div style={{ marginTop: 20 }}>
              <label
                className="d-flex align-items-start"
                style={{ gap: 12, cursor: "pointer" }}
              >
                <input
                  type="checkbox"
                  name="agrees_to_terms"
                  checked={formData.agrees_to_terms}
                  onChange={handleChange}
                  style={{
                    width: 18,
                    height: 18,
                    marginTop: 2,
                    accentColor: "#f59e0b",
                  }}
                />
                <span
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#374151" }}
                >
                  I agree to the terms and privacy policy *
                </span>
              </label>
            </div>
          </Section>

          <div className="text-center" style={{ marginTop: 20 }}>
            <button className="ul-btn" type="submit" disabled={loading}>
              <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------- Small presentational helpers ---------- */

function Section({ title, children }) {
  return (
    <div
      className="ul-section-spacing"
      style={{ paddingTop: 0, paddingBottom: 50 }}
    >
      <div className="ul-section-heading">
        <h3 className="ul-section-title" style={{ fontSize: 20 }}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function Row({ children }) {
  return (
    <div className="row row-cols-1 row-cols-md-2 ul-bs-row">{children}</div>
  );
}

function Input({ label, ...props }) {
  return (
    <div className="col">
      <div className="form-group">
        <label className="mb-1" style={{ fontSize: 12, opacity: 0.9 }}>
          {label}
        </label>
        <input {...props} />
      </div>
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div className="form-group" style={{ marginTop: 8 }}>
      <label className="mb-1" style={{ fontSize: 12, opacity: 0.9 }}>
        {label}
      </label>
      <textarea {...props} rows={4} />
    </div>
  );
}

function CheckboxGroup({ label, items, values, onToggle }) {
  return (
    <div className="mb-3">
      <div className="mb-2" style={{ fontSize: 12, opacity: 0.9 }}>
        {label}
      </div>
      <div
        className="mb-2"
        style={{ fontSize: 11, color: "#6b7280", fontStyle: "italic" }}
      >
        You can select multiple options
      </div>
      <div className="d-flex flex-wrap" style={{ gap: 10 }}>
        {items.map((it) => {
          const checked = values.includes(it);
          const text = it.charAt(0).toUpperCase() + it.slice(1);
          return (
            <label
              key={it}
              className="d-flex align-items-center"
              style={{
                gap: 8,
                padding: "8px 12px",
                borderRadius: 9999,
                border: "1px solid #d1d5db",
                background: checked ? "#ddba3a" : "#fff",
                color: checked ? "#92400e" : "#374151",
                boxShadow: checked ? "inset 0 0 0 2px #ddba3a" : "none",
                cursor: "pointer",
                userSelect: "none",
                transition: "all 0.2s ease",
              }}
              onClick={(e) => {
                e.preventDefault();
                onToggle(it);
              }}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => {
                  e.preventDefault();
                  onToggle(it);
                }}
                style={{ position: "absolute", inset: 0, opacity: 0 }}
              />
              <span style={{ fontSize: 14, fontWeight: 500 }}>{text}</span>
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
