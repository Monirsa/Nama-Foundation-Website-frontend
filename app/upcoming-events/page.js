"use client";

import { useState, useEffect } from "react";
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

const formatEventDate = (dateString) => {
  if (!dateString) return { day: "", month: "" };

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return { day: "", month: "" };
  }

  const day = date.getDate();

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const month = monthNames[date.getMonth()];

  return { day, month };
};

const isUpcomingPublishedEvent = (event) => {
  if (!event?.start_date) return false;

  const status = (event.status || "").toLowerCase().trim();
  const eventDate = new Date(event.start_date);
  const now = new Date();

  return status === "published" && !isNaN(eventDate) && eventDate >= now;
};

export default function EventsPage() {
  const [allEvents, setAllEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 6;

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get("/events");

      let allUpcomingEvents = [];

      const payload = response?.data?.data ?? response?.data ?? response;

      if (Array.isArray(payload?.data)) {
        allUpcomingEvents = payload.data.filter(isUpcomingPublishedEvent);

        const totalPages = payload.last_page || 1;

        if (totalPages > 1) {
          const additionalPages = [];

          for (let page = 2; page <= totalPages; page++) {
            try {
              const pageResponse = await apiClient.get(`/events?page=${page}`);
              const pagePayload =
                pageResponse?.data?.data ?? pageResponse?.data ?? pageResponse;

              if (Array.isArray(pagePayload?.data)) {
                const pageEvents = pagePayload.data.filter(
                  isUpcomingPublishedEvent
                );

                additionalPages.push(...pageEvents);
              }
            } catch (err) {
              console.warn(`Failed to fetch page ${page}:`, err);
            }
          }

          allUpcomingEvents = [...allUpcomingEvents, ...additionalPages];
        }
      } else if (Array.isArray(payload)) {
        allUpcomingEvents = payload.filter(isUpcomingPublishedEvent);
      } else {
        console.warn("Invalid response structure:", response);
        allUpcomingEvents = [];
      }

      allUpcomingEvents.sort(
        (a, b) => new Date(a.start_date) - new Date(b.start_date)
      );

      setAllEvents(allUpcomingEvents);
      setCurrentPage(1);
    } catch (err) {
      console.error("Failed to fetch events:", err);
      setError(err?.message || "Failed to load events");
      setAllEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const totalPages = Math.ceil(allEvents.length / eventsPerPage);
  const startIndex = (currentPage - 1) * eventsPerPage;
  const endIndex = startIndex + eventsPerPage;
  const currentEvents = allEvents.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page && page !== currentPage && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getPageNumbers = () => {
    const maxVisible = 7;
    const pages = [];

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let start = Math.max(1, currentPage - 3);
      let end = Math.min(totalPages, start + maxVisible - 1);

      if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  return (
    <main>
      <WowInitializer />

      <section className="ul-breadcrumb ul-section-spacing Events-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Upcoming Events</h2>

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
                <p>Loading events...</p>
              </div>
            ) : error ? (
              <div className="text-center py-5">
                <p className="text-danger">Error: {error}</p>
              </div>
            ) : allEvents.length === 0 ? (
              <div className="text-center py-5">
                <div style={{ padding: "60px 20px" }}>
                  <h3 style={{ marginBottom: "15px", color: "#333" }}>
                    No Events Currently Available
                  </h3>

                  <p style={{ color: "#666", fontSize: "16px" }}>
                    There are no upcoming events at this time. Please check back
                    later for new events.
                  </p>
                </div>
              </div>
            ) : currentEvents.length === 0 ? (
              <div className="text-center py-5">
                <p>No events available on this page.</p>
              </div>
            ) : (
              <div className="row ul-bs-row row-cols-lg-2 row-cols-1">
                {currentEvents.map((event) => {
                  const { day, month } = formatEventDate(event.start_date);

                  const imageUrl = getImageUrl(
                    event.featured_image_url ||
                      event.featured_image ||
                      event.imageUrl ||
                      event.coverImageUrl ||
                      ""
                  );

                  const cleanDescription =
                    stripHtml(event.short_description) ||
                    stripHtml(event.description).slice(0, 170) ||
                    "No description available.";

                  return (
                    <div key={event.id} className="col wow animate__fadeInUp">
                      <div
                        className="ul-event ul-event--inner mb-3"
                        data-wow-duration=".6s"
                        data-wow-offset="100"
                      >
                        <div
                          className="ul-event-img"
                          style={{
                            width: "100%",
                            aspectRatio: "272 / 286",
                            overflow: "hidden",
                            position: "relative",
                          }}
                        >
                          <img
                            src={imageUrl}
                            alt={event.title || "Event Image"}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                          />

                          {day && month && (
                            <span className="date">
                              {day} <span>{month}</span>
                            </span>
                          )}
                        </div>

                        <div className="ul-event-txt">
                          <h3 className="ul-event-title">
                            <Link href={`/upcoming-events/${event.id}`}>
                              {event.title}
                            </Link>
                          </h3>

                          <p className="ul-event-descr">{cleanDescription}</p>

                          {event.location && (
                            <div className="ul-event-info">
                              <span className="ul-event-info-title">Venue</span>

                              <p className="ul-event-info-descr">
                                {event.location}
                              </p>
                            </div>
                          )}

                          <Link
                            href={`/upcoming-events/${event.id}`}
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

        {!loading && !error && allEvents.length > 0 && totalPages > 1 && (
          <div className="ul-container mt-5">
            <div className="ul-pagination">
              <ul>
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(currentPage - 1);
                    }}
                    className={currentPage === 1 ? "disabled" : ""}
                    style={{
                      pointerEvents: currentPage === 1 ? "none" : "auto",
                      opacity: currentPage === 1 ? 0.5 : 1,
                      cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    }}
                  >
                    <i className="flaticon-back"></i>
                  </a>
                </li>

                <li className="pages">
                  {getPageNumbers().map((page) => (
                    <a
                      key={page}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(page);
                      }}
                      className={currentPage === page ? "active" : ""}
                    >
                      {page}
                    </a>
                  ))}
                </li>

                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(currentPage + 1);
                    }}
                    className={currentPage === totalPages ? "disabled" : ""}
                    style={{
                      pointerEvents:
                        currentPage === totalPages ? "none" : "auto",
                      opacity: currentPage === totalPages ? 0.5 : 1,
                      cursor:
                        currentPage === totalPages ? "not-allowed" : "pointer",
                    }}
                  >
                    <i className="flaticon-next"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}