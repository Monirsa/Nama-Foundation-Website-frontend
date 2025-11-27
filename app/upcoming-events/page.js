"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

const WowInitializer = dynamic(() => import("../components/WowInitializer"), {
  ssr: false,
});

// Helper function to format date
const formatEventDate = (dateString) => {
  if (!dateString) return { day: "", month: "" };

  const date = new Date(dateString);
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

export default function EventsPage() {
  const [allEvents, setAllEvents] = useState([]); // Store all events
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 6;

  // Fetch all events at once
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get("/events");

      if (response?.success && response?.data) {
        const responseData = response.data;

        // Handle different response structures
        let allPublishedEvents = [];

        // Check if response has paginated structure (data.data array)
        if (responseData.data && Array.isArray(responseData.data)) {
          // Paginated response structure: { success: true, data: { data: [...], last_page: X } }
          allPublishedEvents = responseData.data.filter(
            (event) => event.status?.toLowerCase().trim() === "published"
          );

          // Fetch remaining pages if there are more
          const totalPages = responseData.last_page || 1;

          if (totalPages > 1) {
            const additionalPages = [];
            for (let page = 2; page <= totalPages; page++) {
              try {
                const pageResponse = await apiClient.get(
                  `/events?page=${page}`
                );
                if (pageResponse?.success && pageResponse?.data?.data) {
                  const pageEvents = pageResponse.data.data.filter(
                    (event) => event.status === "published"
                  );
                  additionalPages.push(...pageEvents);
                }
              } catch (err) {
                console.warn(`Failed to fetch page ${page}:`, err);
              }
            }
            allPublishedEvents = [...allPublishedEvents, ...additionalPages];
          }
        } else if (Array.isArray(responseData)) {
          // Direct array response
          allPublishedEvents = responseData.filter(
            (event) => event.status?.toLowerCase().trim() === "published"
          );
        }

        setAllEvents(allPublishedEvents);
      } else {
        console.warn("Invalid response structure:", response);
        setAllEvents([]);
      }
    } catch (err) {
      console.error("Failed to fetch events:", err);
      setError(err.message || "Failed to load events");
      setAllEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Calculate pagination
  const totalPages = Math.ceil(allEvents.length / eventsPerPage);
  const startIndex = (currentPage - 1) * eventsPerPage;
  const endIndex = startIndex + eventsPerPage;
  const currentEvents = allEvents.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page && page !== currentPage && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Scroll to top of events section
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Generate pagination page numbers (show max 7 pages)
  const getPageNumbers = () => {
    const maxVisible = 7;
    const pages = [];

    if (totalPages <= maxVisible) {
      // Show all pages if total pages is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages around current page
      let start = Math.max(1, currentPage - 3);
      let end = Math.min(totalPages, start + maxVisible - 1);

      // Adjust start if we're near the end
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
      {/* // <!-- BREADCRUMBS SECTION START --> */}
      <section className="ul-breadcrumb ul-section-spacing">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Events</h2>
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
          {/* <!-- events --> */}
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
                {currentEvents.map((event, index) => {
                  const { day, month } = formatEventDate(event.start_date);
                  const imageUrl =
                    event.featured_image_url || "/img/event-img.jpg";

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
                          <p className="ul-event-descr">
                            {event.short_description || event.description}
                          </p>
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

        {/* Pagination */}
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
