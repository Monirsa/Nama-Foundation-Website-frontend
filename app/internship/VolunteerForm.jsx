"use client";

import React, { useState } from "react";

// If you’ve set up a Next.js rewrite/proxy, keep this:
const API_URL = "/api/volunteers/";
// If you want to hit Django directly, use the full URL instead:
// const API_URL = "http://3.107.236.25/api/volunteers/";

export default function VolunteerForm() {
  const initialData = {
    first_name: "",
    last_name: "",
    email: "",
    nationality: "",
    phone_number: "",
    date_of_birth: "",
    address_line_1: "",
    address_line_2: "",
    city: "",
    state: "",
    zip_code: "",
    country: "",
    languages: "",
    education_level_1: "",
    program_1: "",
    availability_days: ["Monday", "Wednesday"],
    availability_times: ["Morning"],
    interests: ["Technology"],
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
  };

  const prefilledData = {
    first_name: "Jane",
    last_name: "Smith",
    email: "jane.smith2sss3ewradfa3@example.com",
    nationality: "Canadian",
    phone_number: "+1-555-987-6543",
    date_of_birth: "1992-08-22",
    address_line_1: "456 Oak Avenue",
    address_line_2: "Suite 10",
    city: "Toronto",
    state: "ON",
    zip_code: "M5V 3A1",
    country: "Canada",
    languages: "English, French",
    education_level_1: "Master's Degree",
    program_1: "Environmental Science",
    availability_days: ["Tuesday", "Thursday", "Saturday"],
    availability_times: ["Afternoon", "Evening"],
    interests: ["Environment", "Research", "Education"],
    skills_description:
      "Research experience in environmental sciences, data analysis, and community outreach programs.",
    motivation:
      "I want to contribute to environmental conservation efforts and help educate communities about sustainability.",
    emergency_name: "Robert Smith",
    emergency_relationship: "Father",
    emergency_phone: "+1-555-111-2222",
    reference_1_name: "Dr. Emily Johnson",
    reference_1_contact: "emily.johnson@university.ca | +1-555-333-4444",
    has_medical_condition: false,
    condition_details: "",
    agreed_to_terms: true,
  };

  const [formData, setFormData] = useState(initialData);
  const [file, setFile] = useState(null);
  const [requireFile, setRequireFile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle text/checkbox changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle file input
  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] ?? null);
  };

  // Prefill + submit JSON (no file)
  const submitWithoutFile = async () => {
    setFormData(prefilledData);
    setRequireFile(false);
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Send arrays as arrays (backend must accept JSON)
        body: JSON.stringify(prefilledData),
        // credentials: "include", // uncomment if you rely on cookies/CSRF behind the proxy
      });

      if (res.status === 201) {
        setMessage("Submission successful without PDF!");
      } else {
        const err = await safeJson(res);
        setMessage(`Error: ${JSON.stringify(err)}`);
      }
    } catch (err) {
      setMessage(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Prefill and toggle file requirement
  const prefillAndRequireFile = () => {
    setFormData(prefilledData);
    setRequireFile(true);
    setMessage("");
  };

  // Submit multipart with file
  const submitWithFile = async () => {
    if (!file) {
      setMessage("Please upload a PDF file before submitting.");
      return;
    }

    setLoading(true);
    setMessage("");

    const formPayload = new FormData();

    // Append fields; for arrays in multipart, stringify each
    for (const key in formData) {
      const value = formData[key];
      if (Array.isArray(value)) {
        formPayload.append(key, JSON.stringify(value));
      } else if (typeof value === "boolean") {
        formPayload.append(key, value ? "true" : "false");
      } else {
        formPayload.append(key, value ?? "");
      }
    }

    // Append file(s) – adjust field names to match your DRF serializer
    formPayload.append("cv", file);
    formPayload.append("resume", file);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        body: formPayload,
        // credentials: "include", // if needed for auth/CSRF via proxy
      });

      if (res.status === 201) {
        setMessage("Submission successful with PDF!");
        setFile(null);
        setRequireFile(false);
        setFormData(initialData);
      } else {
        const err = await safeJson(res);
        setMessage(`Error: ${JSON.stringify(err)}`);
      }
    } catch (err) {
      setMessage(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 16 }}>
      <h2>Volunteer Form</h2>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
        <button onClick={submitWithoutFile} disabled={loading}>
          Prefill & Submit Without PDF
        </button>

        <button onClick={prefillAndRequireFile} disabled={loading}>
          Prefill & Upload PDF
        </button>
      </div>

      {requireFile && (
        <div style={{ marginTop: 20 }}>
          <h3>Upload PDF File</h3>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
          />
          <div>
            <button
              onClick={submitWithFile}
              disabled={loading || !file}
              style={{ marginTop: 10 }}
            >
              Submit With PDF
            </button>
          </div>
        </div>
      )}

      {!requireFile && (
        <form
          style={{ marginTop: 20 }}
          onSubmit={(e) => {
            e.preventDefault();
            submitWithoutFile();
          }}
        >
          <div>
            <label>First Name:</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Last Name:</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginTop: 10 }}>
            <label>
              <input
                type="checkbox"
                name="agreed_to_terms"
                checked={formData.agreed_to_terms}
                onChange={handleChange}
                required
              />{" "}
              Agree to Terms
            </label>
          </div>

          <button type="submit" disabled={loading} style={{ marginTop: 10 }}>
            Submit Form
          </button>
        </form>
      )}

      {message && (
        <div
          style={{
            marginTop: 20,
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

/** Safely parse JSON error bodies (or return plain text) */
async function safeJson(res) {
  try {
    const txt = await res.text();
    return JSON.parse(txt);
  } catch {
    return { status: res.status, statusText: res.statusText };
  }
}
