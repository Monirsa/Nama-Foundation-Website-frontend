"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

const WowInitializer = dynamic(() => import("../components/WowInitializer"), {
  ssr: false,
});

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_BACK_END || "https://api.namafoundation.org").replace(
    /\/api\/v\d+\/?$/,
    ""
  ); // file URLs use the server root, not /api/v1
const FALLBACK_IMAGE = "/img/event-img.jpg";

const getImageUrl = (path) => {
  if (!path || typeof path !== "string") return FALLBACK_IMAGE;

  const trimmedPath = path.trim();

  if (!trimmedPath) return FALLBACK_IMAGE;

  if (
    trimmedPath.startsWith("http://") ||
    trimmedPath.startsWith("https://") ||
    trimmedPath.startsWith("blob:") ||
    trimmedPath.startsWith("data:")
  ) {
    return trimmedPath;
  }

  const cleanPath = trimmedPath.replace(/^\/+/, "");

  if (cleanPath.startsWith("storage/")) {
    return `${API_BASE_URL}/${cleanPath}`;
  }

  return `${API_BASE_URL}/storage/${cleanPath}`;
};

const stripHtml = (html = "") => {
  if (!html || typeof html !== "string") return "";

  return html
    .replace(/<style[^>]*>.*?<\/style>/gis, "")
    .replace(/<script[^>]*>.*?<\/script>/gis, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
};

const limitText = (text = "", max = 190) => {
  if (!text) return "";
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}...`;
};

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

            <li>Events</li>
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
              <div className="row ul-bs-row row-cols-lg-2 row-cols-1 align-items-stretch">
                {pastEvents.map((event) => {
                  const eventDate = event?.start_date
                    ? new Date(event.start_date)
                    : null;

                  const day =
                    eventDate && !isNaN(eventDate) ? eventDate.getDate() : "";

                  const month =
                    eventDate && !isNaN(eventDate)
                      ? eventDate.toLocaleString("en-US", { month: "short" })
                      : "";

                  const imageUrl = getImageUrl(
                    event.featured_image_url ||
                      event.featured_image ||
                      event.imageUrl ||
                      event.coverImageUrl ||
                      ""
                  );

                  const cleanDescription =
                    limitText(stripHtml(event.short_description), 190) ||
                    limitText(stripHtml(event.description), 190) ||
                    "No description available.";

                  return (
                    <div
                      className="col wow animate__fadeInUp d-flex"
                      key={event.id}
                    >
                      <div
                        className="ul-event ul-event--inner past-event-card h-100 w-100"
                        data-wow-duration=".6s"
                        data-wow-offset="100"
                      >
                        <div className="ul-event-img past-event-card-img">
                          <img
                            src={imageUrl}
                            alt={event.title || "Event Image"}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                          />

                          <span className="date past-event-date">
                            {day} <span>{month}</span>
                          </span>
                        </div>

                        <div className="ul-event-txt past-event-card-content">
                          <h3 className="ul-event-title past-event-title">
                            <Link href={`/past-events/${event.id}`}>
                              {event.title}
                            </Link>
                          </h3>

                          <p className="ul-event-descr past-event-description">
                            {cleanDescription}
                          </p>

                          <div className="ul-event-info past-event-info">
                            <span className="ul-event-info-title">Venue</span>

                            <p className="ul-event-info-descr">
                              {event.location || "TBD"}
                            </p>
                          </div>

                          <Link
                            href={`/past-events/${event.id}`}
                            className="ul-btn past-event-btn"
                          >
                            <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>
                            <span>Event Details</span>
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