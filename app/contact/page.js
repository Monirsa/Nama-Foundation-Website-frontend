"use client";

import Header from "../shared/Header";
import React, { useState } from "react";
import { apiClient } from "@/lib/api-client";
import { useToast } from "@/hooks/use-toast";

export default function Collect() {
  const [loading, setLoading] = useState(false);
  const [serverMsg, setServerMsg] = useState("");
  const [serverErr, setServerErr] = useState(null);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerMsg("");
    setServerErr(null);

    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    const errs = {};
    if (!name) errs.name = ["This field is required."];
    if (!email) errs.email = ["This field is required."];
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = ["Enter a valid email address."];
    if (!subject) errs.subject = ["Subject cannot be empty."];
    if (!message) errs.message = ["Message cannot be empty."];

    if (Object.keys(errs).length) {
      setServerErr(errs);
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.post("/contact-requests", {
        name,
        email,
        subject,
        message,
      });

      setServerMsg(
        response?.message || "Contact request submitted successfully!"
      );
      setServerErr(null);
      form.reset();

      toast({
        title: "Success!",
        description: "Contact request submitted successfully! ✅",
      });
    } catch (err) {
      setServerErr({
        error: [err?.message || "Failed to submit contact request"],
      });
      setServerMsg("");

      toast({
        title: "Submission Failed",
        description: err?.message || "Failed to submit contact request",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const renderErrors = (errs) => {
    if (!errs) return null;
    return (
      <ul className="ul-alert ul-alert-danger" style={{ marginTop: 12 }}>
        {Object.entries(errs).map(([field, msgs]) => (
          <li key={field}>
            <strong>{field}:</strong>{" "}
            {Array.isArray(msgs) ? msgs.join(" ") : String(msgs)}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <main>
      <section className="ul-breadcrumb ul-section-spacing">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title m-2">Contact us</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Contact us</li>
          </ul>
        </div>
      </section>

      <section className="ul-inner-contact ul-section-spacing">
        <div className="ul-section-heading justify-content-center text-center">
          <div>
            <span className="ul-section-sub-title">Contact us</span>
            <h2 className="ul-section-title">Feel Free To Write Us Anytime</h2>
          </div>
        </div>

        <div className="ul-inner-contact-container">
          <form
            className="ul-contact-form ul-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="row row-cols-1 row-cols-xxs-1 ul-bs-row">
              <div className="col">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                  />
                </div>
              </div>
              <div className="col">
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Type your message"
                    rows={5}
                    required
                  ></textarea>
                </div>
              </div>

              <div className="col-12">
                {serverMsg && (
                  <div
                    className="ul-alert ul-alert-success"
                    style={{ marginTop: 8 }}
                  >
                    {serverMsg}
                  </div>
                )}
                {renderErrors(serverErr)}
              </div>

              <div className="col-12 text-center">
                <button className="ul-btn" type="submit" disabled={loading}>
                  <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                  {loading ? "Sending..." : "Get in Touch"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
