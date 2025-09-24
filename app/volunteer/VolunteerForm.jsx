"use client";

export default function VolunteerApplicationForm() {
  return (
    <div className="ul-inner-contact-container">
      <form action="#" method="post" className="ul-contact-form ul-form">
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
              <input type="text" id="firstName" name="firstName" placeholder="First Name" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="lastName">
                Last Name <span className="required">*</span>
              </label>
              <input type="text" id="lastName" name="lastName" placeholder="Last Name" />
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
              <input type="text" id="address1" name="address1" placeholder="Address Line 1" />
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
              <input type="text" id="city" name="city" placeholder="City" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="state">
                State <span className="required">*</span>
              </label>
              <input type="text" id="state" name="state" placeholder="State" />
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="zip">
                Zip Code <span className="required">*</span>
              </label>
              <input type="text" id="zip" name="zip" placeholder="Zip" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="country">
                Country <span className="required">*</span>
              </label>
              <select id="country" name="country" defaultValue="">
                <option value="">Select Country</option>
                <option value="Malaysia">Malaysia</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="Syria">Syria</option>
                <option value="Indonesia">Indonesia</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="email">
                Email <span className="required">*</span>
              </label>
              <input type="email" id="email" name="email" placeholder="Email Address" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="phone">
                Phone Number <span className="required">*</span>
              </label>
              <input type="text" id="phone" name="phone" placeholder="Phone Number" />
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="nationality">
                Nationality <span className="required">*</span>
              </label>
              <select id="nationality" name="nationality" defaultValue="">
                <option value="">Select Country</option>
                <option value="Malaysian">Malaysian</option>
                <option value="Syrian">Syrian</option>
                <option value="Saudi">Saudi</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="dob">
                Date of Birth <span className="required">*</span>
              </label>
              <input type="date" id="dob" name="dob" />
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
              <select id="educationLevel1" name="educationLevel1" defaultValue="">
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
              <input type="text" id="program1" name="program1" placeholder="Program" />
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
              <input type="text" id="org1" name="organization1" placeholder="Organization Name" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="role1">
                Role/Responsibilities <span className="required">*</span>
              </label>
              <input type="text" id="role1" name="role1" placeholder="Role/Responsibilities" />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label htmlFor="duration1">
                Duration <span className="required">*</span>
              </label>
              <input type="text" id="duration1" name="duration1" placeholder="Duration" />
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
                <label><input type="radio" name="medicalCondition" value="No" /> No</label>
                <label><input type="radio" name="medicalCondition" value="Yes" /> Yes</label>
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
            </div>
          </div>

          {/* ================= Submit ================= */}
          <div className="col-12 text-left">
            <button type="submit" className="ul-btn">
              Submit Form
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
