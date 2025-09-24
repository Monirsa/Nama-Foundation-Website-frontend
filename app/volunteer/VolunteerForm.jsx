"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function VolunteerApplicationForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  function validate(fd) {
    const err = {};
    const required = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "nationality",
      "dob",
      "address1",
      "city",
      "state",
      "zip",
      "country",
      "educationLevel1",
      "program1",
    ];
    for (const k of required) {
      if (!fd.get(k)) err[k] = "Required";
    }
    const days = fd.getAll("days");
    if (!days || days.length === 0) err["days"] = "Select at least one day";
    const times = fd.getAll("preferredTime");
    if (!times || times.length === 0) err["preferredTime"] = "Select at least one time";
    if (!fd.get("declarationAgree")) err["declarationAgree"] = "Please agree to the declaration";
    return err;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const err = validate(fd);
    setErrors(err);
    setFormError("");
    if (Object.keys(err).length) {
      toast({ title: "Missing information", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const getAll = (name) => Array.from(fd.getAll(name) || []);
    // Pre-validate file sizes to avoid 413 from server
    const cvFile = fd.get("cv");
    const resumeFile = fd.get("resume");
    const MAX_MB = 2; // adjust to match backend limit
    const MAX_BYTES = MAX_MB * 1024 * 1024;
    if ((cvFile instanceof File && cvFile.size > MAX_BYTES) || (resumeFile instanceof File && resumeFile.size > MAX_BYTES)) {
      const which = (cvFile instanceof File && cvFile.size > MAX_BYTES) ? "CV" : "Resume";
      const msg = `${which} is too large. Max ${MAX_MB}MB.`;
      setFormError(msg);
      toast({ title: "File too large", description: msg, variant: "destructive" });
      setSubmitting(false);
      return;
    }
    const payload = {
      first_name: fd.get("firstName") || "",
      last_name: fd.get("lastName") || "",
      email: fd.get("email") || "",
      nationality: fd.get("nationality") || "",
      phone_number: fd.get("phone") || "",
      date_of_birth: fd.get("dob") || "",
      address_line_1: fd.get("address1") || "",
      address_line_2: fd.get("address2") || "",
      city: fd.get("city") || "",
      state: fd.get("state") || "",
      zip_code: fd.get("zip") || "",
      country: fd.get("country") || "",
      languages: (fd.get("languages") || "").toString(),
      education_level_1: fd.get("educationLevel1") || "",
      program_1: fd.get("program1") || "",
      education_2: fd.get("educationLevel2") || "",
      program_2: fd.get("program2") || "",
      education_3: fd.get("educationLevel3") || "",
      program_3: fd.get("program3") || "",
      availability_days: getAll("days"),
      availability_times: getAll("preferredTime"),
      interests: getAll("interests"),
      skills_description: fd.get("skills") || "",
      experience_1_name: fd.get("organization1") || "",
      experience_1_role: fd.get("role1") || "",
      experience_1_duration: fd.get("duration1") || "",
      experience_2: [
        fd.get("organization2"),
        fd.get("role2"),
        fd.get("duration2"),
      ]
        .filter(Boolean)
        .join(" | "),
      motivation: fd.get("motivation") || "",
      emergency_name: fd.get("emergencyName") || "",
      emergency_relationship: fd.get("relationship") || "",
      emergency_phone: fd.get("emergencyPhone") || "",
      reference_1_name: fd.get("referenceName1") || "",
      reference_1_contact: fd.get("referenceContact1") || "",
      reference_2_name: fd.get("referenceName2") || "",
      reference_2_contact: fd.get("referenceContact2") || "",
      has_medical_condition: String(fd.get("medicalCondition")) === "Yes",
      condition_details: fd.get("medicalDetails") || "",
      agreed_to_terms: !!fd.get("declarationAgree"),
    };

    // Compose optional nested objects expected by backend (as JSON strings)
    const additionalEducation = {};
    if (payload.education_2) additionalEducation.education_2 = payload.education_2;
    if (payload.program_2) additionalEducation.program_2 = payload.program_2;
    const additionalExperience = {};
    if (payload.experience_2) additionalExperience.experience_2 = payload.experience_2;

    try {
      // Build multipart form so optional files can be uploaded
      const cv = cvFile;
      const resume = resumeFile;

      let res, data;
      const hasFiles = (cv instanceof File && cv.size > 0) || (resume instanceof File && resume.size > 0);
      if (hasFiles) {
        const out = new FormData();

        // Helper to append array values as repeated fields (no JSON.stringify)
        const appendArray = (fd, key, arr) => {
          (arr || []).forEach((val) => fd.append(key, String(val)));
        };

        // Append scalars first
        const scalarKeys = [
          "first_name","last_name","email","nationality","phone_number","date_of_birth",
          "address_line_1","address_line_2","city","state","zip_code","country","languages",
          "education_level_1","program_1","education_2","program_2","education_3","program_3",
          "skills_description","experience_1_name","experience_1_role","experience_1_duration",
          "experience_2","motivation","emergency_name","emergency_relationship","emergency_phone",
          "reference_1_name","reference_1_contact","reference_2_name","reference_2_contact",
          "condition_details"
        ];
        scalarKeys.forEach((k)=>{ if (payload[k] != null) out.append(k, String(payload[k])); });
        out.append("has_medical_condition", String(payload.has_medical_condition));
        out.append("agreed_to_terms", String(payload.agreed_to_terms));

        // Arrays: backend requires these keys and array values encoded as JSON strings
        if (Array.isArray(payload.availability_days)) {
          out.append("availability_days", JSON.stringify(payload.availability_days));
        }
        if (Array.isArray(payload.availability_times)) {
          out.append("availability_times", JSON.stringify(payload.availability_times));
        }
        if (Array.isArray(payload.interests)) {
          out.append("interests", JSON.stringify(payload.interests));
        }
        // Optional nested JSON blobs (backend may accept as JSON strings in multipart)
        if (Object.keys(additionalEducation).length) {
          out.append("additional_education", JSON.stringify(additionalEducation));
        }
        if (Object.keys(additionalExperience).length) {
          out.append("additional_experience", JSON.stringify(additionalExperience));
        }
        if (cv instanceof File && cv.size > 0) out.append("cv", cv);
        if (resume instanceof File && resume.size > 0) out.append("resume", resume);

        res = await fetch("/api/volunteers", { method: "POST", body: out });
        data = await res.json().catch(() => null);
      } else {
        // Send arrays as true JSON arrays in JSON body
        const jsonBody = {
          ...payload,
        };
        // Include optional nested objects as real JSON objects
        if (Object.keys(additionalEducation).length) jsonBody.additional_education = additionalEducation;
        if (Object.keys(additionalExperience).length) jsonBody.additional_experience = additionalExperience;
        res = await fetch("/api/volunteers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(jsonBody),
        });
        data = await res.json().catch(() => null);
      }
      if (!res.ok) {
        // Map backend errors to inline fields where possible
        const backend = (data && typeof data === "object") ? data : {};
        const map = {
          first_name: "firstName",
          last_name: "lastName",
          email: "email",
          phone_number: "phone",
          nationality: "nationality",
          date_of_birth: "dob",
          address_line_1: "address1",
          address_line_2: "address2",
          city: "city",
          state: "state",
          zip_code: "zip",
          country: "country",
          languages: "languages",
          education_level_1: "educationLevel1",
          program_1: "program1",
          education_2: "educationLevel2",
          program_2: "program2",
          education_3: "educationLevel3",
          program_3: "program3",
          availability_days: "days",
          availability_times: "preferredTime",
          interests: "interests",
          skills_description: "skills",
          experience_1_name: "organization1",
          experience_1_role: "role1",
          experience_1_duration: "duration1",
          motivation: "motivation",
          emergency_name: "emergencyName",
          emergency_relationship: "relationship",
          emergency_phone: "emergencyPhone",
          reference_1_name: "referenceName1",
          reference_1_contact: "referenceContact1",
          reference_2_name: "referenceName2",
          reference_2_contact: "referenceContact2",
          cv: "cv",
          resume: "resume",
          agreed_to_terms: "declarationAgree",
        };
        const errObj = {};
        if (backend && typeof backend === "object") {
          Object.entries(backend).forEach(([k, v]) => {
            const key = map[k] || k;
            const msg = Array.isArray(v) ? v.join(", ") : String(v);
            errObj[key] = msg || "Invalid";
          });
        }
        if (Object.keys(errObj).length) setErrors(errObj);
        // Prefer API-provided messages verbatim
        let message = "";
        if (backend?.detail) message = String(backend.detail);
        else if (backend?.non_field_errors) message = Array.isArray(backend.non_field_errors) ? backend.non_field_errors.join("; ") : String(backend.non_field_errors);
        else if (typeof data === "string") message = data;
        else if (Object.values(errObj)[0]) message = String(Object.values(errObj)[0]);
        else message = `HTTP ${res.status}`;
        setFormError(message);
        throw new Error(String(message));
      }
      toast({ title: "Submitted successfully", description: "Thank you for applying!" });
      form.reset();
      router.push("/");
    } catch (err) {
      toast({ title: "Submission failed", description: formError || err?.message || "Please try again.", variant: "destructive" });
    }
    finally { setSubmitting(false); }
  }

  return (
    <div className="ul-inner-contact-container">
      {formError && (
        <div className="mb-4 p-3 rounded-md border border-red-300 bg-red-50 text-red-700">
          {formError}
        </div>
      )}
      <form onSubmit={handleSubmit} className="ul-contact-form ul-form">
        <div className="row row-cols-1 row-cols-xxs-1 ul-bs-row">
          {/* ================= Header ================= */}
          <div className="col-12 text-center">
            <h2 className="ul-title">Name Foundation Volunteer Application Form</h2>
          </div>

          {/* ================= Personal Information ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Personal Information:</h3>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="firstName">
                First Name <span className="required">*</span>
              </label>
              <input type="text" id="firstName" name="firstName" placeholder="First Name" required />
              {errors.firstName && <small className="text-red-600">{errors.firstName}</small>}
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="lastName">
                Last Name <span className="required">*</span>
              </label>
              <input type="text" id="lastName" name="lastName" placeholder="Last Name" required />
              {errors.lastName && <small className="text-red-600">{errors.lastName}</small>}
            </div>
          </div>

          {/* Address block: two-column rows */}
          <div className="col-12">
            <div className="form-group">
              <label>Address</label>
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="address1">
                Address Line 1 <span className="required">*</span>
              </label>
              <input type="text" id="address1" name="address1" placeholder="Address Line 1" required />
              {errors.address1 && <small className="text-red-600">{errors.address1}</small>}
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="address2">
                Address Line 2 <span className="required">*</span>
              </label>
              <input type="text" id="address2" name="address2" placeholder="Address Line 2" />
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="city">
                City <span className="required">*</span>
              </label>
              <input type="text" id="city" name="city" placeholder="City" required />
              {errors.city && <small className="text-red-600">{errors.city}</small>}
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="state">
                State <span className="required">*</span>
              </label>
              <input type="text" id="state" name="state" placeholder="State" required />
              {errors.state && <small className="text-red-600">{errors.state}</small>}
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="zip">
                Zip Code <span className="required">*</span>
              </label>
              <input type="text" id="zip" name="zip" placeholder="Zip" required />
              {errors.zip && <small className="text-red-600">{errors.zip}</small>}
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="country">
                Country <span className="required">*</span>
              </label>
              <select id="country" name="country" defaultValue="" required>
                <option value="">Select Country</option>
                <option value="Malaysia">Malaysia</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="Syria">Syria</option>
                <option value="Indonesia">Indonesia</option>
                <option value="Other">Other</option>
              </select>
              {errors.country && <small className="text-red-600">{errors.country}</small>}
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="email">
                Email <span className="required">*</span>
              </label>
              <input type="email" id="email" name="email" placeholder="Email Address" required />
              {errors.email && <small className="text-red-600">{errors.email}</small>}
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="phone">
                Phone Number <span className="required">*</span>
              </label>
              <input type="text" id="phone" name="phone" placeholder="Phone Number" required />
              {errors.phone && <small className="text-red-600">{errors.phone}</small>}
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="nationality">
                Nationality <span className="required">*</span>
              </label>
              <select id="nationality" name="nationality" defaultValue="" required>
                <option value="">Select Country</option>
                <option value="Malaysian">Malaysian</option>
                <option value="Syrian">Syrian</option>
                <option value="Saudi">Saudi</option>
                <option value="Other">Other</option>
              </select>
              {errors.nationality && <small className="text-red-600">{errors.nationality}</small>}
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="dob">
                Date of Birth <span className="required">*</span>
              </label>
              <input type="date" id="dob" name="dob" required />
              {errors.dob && <small className="text-red-600">{errors.dob}</small>}
            </div>
          </div>

          <div className="col-12">
            <div className="form-group">
              <label htmlFor="languages">Language Proficiency (Please list languages spoken)</label>
              <textarea id="languages" name="languages" placeholder=""></textarea>
            </div>
          </div>

          {/* ================= Education ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Education</h3>
            <p className="ul-section-desc">Some description about this section</p>
          </div>

          {/* Education row #1 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="educationLevel1">
                Education Level <span className="required">*</span>
              </label>
              <select id="educationLevel1" name="educationLevel1" defaultValue="" required>
                <option value="">- Select -</option>
                <option>High School</option>
                <option>Diploma</option>
                <option>Bachelor</option>
                <option>Master</option>
                <option>PhD</option>
              </select>
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="program1">
                Program <span className="required">*</span>
              </label>
              <input type="text" id="program1" name="program1" placeholder="Program" required />
              {errors.program1 && <small className="text-red-600">{errors.program1}</small>}
            </div>
          </div>

          {/* Education row #2 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="educationLevel2">Education Level</label>
              <select id="educationLevel2" name="educationLevel2" defaultValue="">
                <option value="">- Select -</option>
                <option>High School</option>
                <option>Diploma</option>
                <option>Bachelor</option>
                <option>Master</option>
                <option>PhD</option>
              </select>
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="program2">Program</label>
              <input type="text" id="program2" name="program2" placeholder="Program" />
            </div>
          </div>

          {/* Education row #3 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="educationLevel3">Education Level</label>
              <select id="educationLevel3" name="educationLevel3" defaultValue="">
                <option value="">- Select -</option>
                <option>High School</option>
                <option>Diploma</option>
                <option>Bachelor</option>
                <option>Master</option>
                <option>PhD</option>
              </select>
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="program3">Program</label>
              <input type="text" id="program3" name="program3" placeholder="Program" />
            </div>
          </div>

          {/* ================= Availability ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Availability</h3>
          </div>

          <div className="col">
            <div className="form-group">
              <label>
                Days of the Week Available <span className="required">*</span>
              </label>
              <div className="checkbox-group">
                {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((d) => (
                  <label key={d}><input type="checkbox" name="days" value={d} /> {d}</label>
                ))}
              </div>
              {errors.days && <small className="text-red-600">{errors.days}</small>}
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label>
                Preferred Time <span className="required">*</span>
              </label>
              <div className="checkbox-group">
                {["Morning","Afternoon","Evening"].map((t) => (
                  <label key={t}><input type="checkbox" name="preferredTime" value={t} /> {t}</label>
                ))}
              </div>
              {errors.preferredTime && <small className="text-red-600">{errors.preferredTime}</small>}
            </div>
          </div>

          {/* ================= Skills & Interests ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Skills and Interests</h3>
          </div>

          <div className="col">
            <div className="form-group">
              <label>
                Interests <span className="required">*</span>
              </label>
              <div className="checkbox-group">
                {[
                  "Children","Disabled","Old folks","Orphanage",
                  "Environment","Technology","Advocacy",
                  "Student and Education","Refugee",
                ].map((i) => (
                  <label key={i}><input type="checkbox" name="interests" value={i} /> {i}</label>
                ))}
              </div>
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="skills">
                Do you possess any particular skills that you can apply here? Please specify.
              </label>
              <textarea id="skills" name="skills" placeholder=""></textarea>
            </div>
          </div>

          {/* ================= Previous Volunteer Experience ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Previous Volunteer Experience:</h3>
          </div>

          {/* Experience row #1 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="org1">
                Organization Name <span className="required">*</span>
              </label>
              <input type="text" id="org1" name="organization1" placeholder="Organization Name" required />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="role1">
                Role/Responsibilities <span className="required">*</span>
              </label>
              <input type="text" id="role1" name="role1" placeholder="Role/Responsibilities" required />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="duration1">
                Duration <span className="required">*</span>
              </label>
              <input type="text" id="duration1" name="duration1" placeholder="Duration" required />
            </div>
          </div>

          {/* Experience row #2 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="org2">Organization Name</label>
              <input type="text" id="org2" name="organization2" placeholder="Organization Name" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="role2">Role/Responsibilities</label>
              <input type="text" id="role2" name="role2" placeholder="Role/Responsibilities" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="duration2">Duration</label>
              <input type="text" id="duration2" name="duration2" placeholder="Duration" />
            </div>
          </div>

          <div className="col-12">
            <div className="form-group">
              <label htmlFor="motivation">
                Why do you want to volunteer with us? <span className="required">*</span>
              </label>
              <input type="text" id="motivation" name="motivation" placeholder="" />
            </div>
          </div>

          {/* ================= References ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">References</h3>
          </div>

          {/* Reference #1 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="refName1">
                Name <span className="required">*</span>
              </label>
              <input type="text" id="refName1" name="referenceName1" placeholder="First Name" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="refContact1">
                Contact Information <span className="required">*</span>
              </label>
              <input type="text" id="refContact1" name="referenceContact1" placeholder="Contact Information" />
            </div>
          </div>

          {/* Reference #2 */}
          <div className="col">
            <div className="form-group">
              <label htmlFor="refName2">Name</label>
              <input type="text" id="refName2" name="referenceName2" placeholder="First Name" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="refContact2">Contact Information</label>
              <input type="text" id="refContact2" name="referenceContact2" placeholder="Contact Information" />
            </div>
          </div>

          {/* ================= Emergency Contact ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Emergency Contact</h3>
            <p className="ul-section-desc">Some description about this section</p>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="emergencyName">Emergency Contact Name</label>
              <input type="text" id="emergencyName" name="emergencyName" placeholder="Emergency Contact Name" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="relationship">Relationship</label>
              <input type="text" id="relationship" name="relationship" placeholder="Relationship" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="emergencyPhone">Emergency Contact Phone</label>
              <input type="text" id="emergencyPhone" name="emergencyPhone" placeholder="Emergency Contact Phone" />
            </div>
          </div>

          {/* ================= Documents (optional) ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Documents (optional)</h3>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="cv">CV (PDF/DOC)</label>
              <input type="file" id="cv" name="cv" accept=".pdf,.doc,.docx" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="resume">Resume (PDF/DOC)</label>
              <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" />
            </div>
          </div>

          {/* ================= Declaration ================= */}
          <div className="col-12">
            <h3 className="ul-section-title">Declaration</h3>
          </div>

          <div className="col">
            <div className="form-group">
              <label>
                Do you have any medical/other conditions which might limit your performance as a volunteer?{" "}
                <span className="required">*</span>
              </label>
              <div className="radio-group">
                <label><input type="radio" name="medicalCondition" value="No" required /> No</label>
                <label><input type="radio" name="medicalCondition" value="Yes" required /> Yes</label>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="medicalDetails">If yes, please specify.</label>
              <input type="text" id="medicalDetails" name="medicalDetails" placeholder="" />
            </div>
          </div>

          <div className="col-12">
            <div className="form-group">
              <label className="checkbox-inline">
                <input type="checkbox" name="declarationAgree" />{" "}
                I commit to performing the duties outlined in the job's duty statement to the best of my ability and adhere
                to the guidelines set forth by NAMA Foundation. I affirm that my responses to the preceding questions are
                accurate, complete, and truthful to the best of my knowledge. I acknowledge that any misrepresentation or
                omission in this application may result in the disqualification of my candidacy or, if selected as a
                full-time volunteer, may lead to the early termination of my contract.
              </label>
              {errors.declarationAgree && <small className="text-red-600">{errors.declarationAgree}</small>}
            </div>
          </div>

          {/* ================= Submit ================= */}
          <div className="col-12 text-left">
            <button type="submit" className="ul-btn" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Form"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
