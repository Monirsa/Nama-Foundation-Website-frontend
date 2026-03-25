"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

const WowInitializer = dynamic(() => import("../components/WowInitializer"), {
  ssr: false,
});

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiClient.get("/events");
        const payload = response?.data?.data;

        const list = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
          ? payload
          : [];

        setEvents(list);
      } catch (err) {
        console.error("Failed to load past events:", err);
        setError(err?.message || "Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const pastEvents = useMemo(() => {
        const now = new Date();

        return events
            .filter((event) => {
            if (!event?.start_date) return false;

            const eventDate = new Date(event.start_date);
            const status = (event?.status || "").toLowerCase();

            return !isNaN(eventDate) && eventDate < now && status === "published";
            })
            .sort((a, b) => new Date(b.start_date) - new Date(a.start_date));
        }, [events]);

  return (
    <main>
      <WowInitializer />

      <section className="ul-breadcrumb ul-section-spacing Events-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Past Events</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Past Events</li>
          </ul>
        </div>
      </section>

      <section className="ul-section-spacing">
        <div className="ul-container">
          <div className="ul-events-wrapper">
            {loading ? (
              <div className="text-center py-5">
                <h3>Loading past events...</h3>
              </div>
            ) : error ? (
              <div className="text-center py-5">
                <h3>Error loading events</h3>
                <p>{error}</p>
              </div>
            ) : pastEvents.length === 0 ? (
              <div className="text-center py-5">
                <h3>No past events found</h3>
              </div>
            ) : (
              <div className="row ul-bs-row row-cols-lg-2 row-cols-1">
                {pastEvents.map((event, index) => {
                  const eventDate = event?.start_date
                    ? new Date(event.start_date)
                    : null;

                  const day =
                    eventDate && !isNaN(eventDate) ? eventDate.getDate() : "";
                  const month =
                    eventDate && !isNaN(eventDate)
                      ? eventDate.toLocaleString("en-US", { month: "short" })
                      : "";

                  return (
                    <div
                      className="col wow animate__fadeInUp"
                      key={event.id}
                    >
                      <div
                        className={`ul-event ul-event--inner ${
                          index % 2 === 0 ? "mb-3" : ""
                        }`}
                        data-wow-duration=".6s"
                        data-wow-offset="100"
                      >
                        <div className="ul-event-img">
                          <img
                            src={
                              event.featured_image_url || "/img/event-img.jpg"
                            }
                            alt={event.title || "Event Image"}
                          />
                          <span className="date">
                            {day} <span>{month}</span>
                          </span>
                        </div>

                        <div className="ul-event-txt">
                          <h3 className="ul-event-title">
                            <Link href={`/past-events/${event.id}`}>
                              {event.title}
                            </Link>
                          </h3>

                          <p className="ul-event-descr">
                            {event.short_description ||
                              event.description ||
                              "No description available."}
                          </p>

                          <div className="ul-event-info">
                            <span className="ul-event-info-title">Venue</span>
                            <p className="ul-event-info-descr">
                              {event.location || "TBD"}
                            </p>
                          </div>

                          <Link
                            href={`/past-events/${event.id}`}
                            className="ul-btn"
                          >
                            <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                            Event Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}