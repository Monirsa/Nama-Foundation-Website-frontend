"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";
import "swiper/css";
import SwiperManager from "../../js/SwiperManager";

// Helper function to format date
const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Helper function to format time
const formatTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function EventPage() {
  const params = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiClient.get(`/events/${params.id}`);

        if (response?.success && response?.data) {
          // Map API response to component structure
          const eventData = response.data;
          setEvent({
            id: eventData.id,
            eventName: eventData.title,
            title: eventData.title,
            miniDescription: eventData.short_description,
            eventDetails: eventData.description,
            eventDescriptionHTML: eventData.description,
            start_date: eventData.start_date,
            end_date: eventData.end_date,
            location: eventData.location,
            status: eventData.status,
            imageUrl: eventData.featured_image_url,
            gallery: eventData.galleries || [],
            metadata: eventData.metadata,
          });
        } else {
          throw new Error("Event not found");
        }
      } catch (err) {
        console.error("Error fetching event:", err);
        setError(err.message || "Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchEvent();
    }
  }, [params.id]);

  if (loading) {
    return (
      <main className="overflow-hidden">
        <div className="ul-container ul-section-spacing">
          <div className="text-center">
            <h2>Loading event details...</h2>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="overflow-hidden">
        <div className="ul-container ul-section-spacing">
          <div className="text-center">
            <h2>Error loading event</h2>
            <p>{error}</p>
          </div>
        </div>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="overflow-hidden">
        <div className="ul-container ul-section-spacing">
          <div className="text-center">
            <h2>Event not found</h2>
          </div>
        </div>
      </main>
    );
  }

  const swiperConfigs = [
    {
      selector: ".ul-project-details-img-slider",
      options: {
        slidesPerView: 1,
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".ul-project-details-slider-nav .next",
          prevEl: ".ul-project-details-slider-nav .prev",
        },
      },
    },
  ];

  return (
    <main className="overflow-hidden">
      {/* <!-- BREADCRUMBS SECTION START --> */}
      <section className="ul-breadcrumb ul-section-spacing">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">{event.eventName}</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>
              <Link href="/upcoming-events">Upcoming Events</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>{event.eventName}</li>
          </ul>
        </div>
      </section>
      {/* <!-- BREADCRUMBS SECTION END --> */}

      <div className="ul-container ul-section-spacing">
        {/* Event Images Slider */}
        {event.gallery && event.gallery.length > 0 && (
          <div className="ul-project-details-img-slider swiper">
            <div className="swiper-wrapper">
              {event.gallery.map((image, index) => (
                <div key={image.id || index} className="swiper-slide">
                  <div>
                    <img
                      src={image.image_url}
                      alt={image.alt_text || `Event gallery ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="ul-project-details-slider-nav ul-slider-nav">
              <button className="prev">
                <i className="flaticon-back"></i>
              </button>
              <button className="next">
                <i className="flaticon-next"></i>
              </button>
            </div>
          </div>
        )}

        {/* Cover Image if no gallery */}
        {(!event.gallery || event.gallery.length === 0) && event.imageUrl && (
          <div className="mb-4">
            <img
              src={event.imageUrl}
              alt={event.eventName}
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </div>
        )}

        <div className="row gx-5 gy-4 flex-column-reverse flex-lg-row">
          {/* event details content */}
          <div className="col-md-8">
            <div className="ul-event-details">
              <h2 className="ul-event-details-title">{event.eventName}</h2>

              {event.miniDescription && (
                <p
                  className="ul-event-details-descr mb-4"
                  style={{ fontSize: "1.1rem", color: "#666" }}
                >
                  {event.miniDescription}
                </p>
              )}

              {event.eventDetails && (
                <div className="mb-4">
                  <p style={{ lineHeight: "1.8", color: "#333" }}>
                    {event.eventDetails}
                  </p>
                </div>
              )}

              {event.eventDescriptionHTML && (
                <div
                  className="mb-4"
                  style={{ lineHeight: "1.8" }}
                  dangerouslySetInnerHTML={{
                    __html: event.eventDescriptionHTML,
                  }}
                />
              )}
            </div>
          </div>

          {/* sidebar */}
          <div className="col-md-4">
            <div className="ul-project-details-infos">
              <h4 className="ul-project-details-infos-title">
                Event Information
              </h4>
              <ul className="ul-project-details-infos-list">
                {event.start_date && (
                  <li>
                    <span className="key">START DATE</span>:{" "}
                    <span className="value">
                      {formatDate(event.start_date)}
                    </span>
                  </li>
                )}
                {event.end_date && (
                  <li>
                    <span className="key">END DATE</span>:{" "}
                    <span className="value">{formatDate(event.end_date)}</span>
                  </li>
                )}
                {event.start_date && event.end_date && (
                  <li>
                    <span className="key">TIME</span>:{" "}
                    <span className="value">
                      {formatTime(event.start_date)} -{" "}
                      {formatTime(event.end_date)}
                    </span>
                  </li>
                )}
                {event.location && (
                  <li>
                    <span className="key">LOCATION</span>:{" "}
                    <span className="value">{event.location}</span>
                  </li>
                )}
                <li>
                  <span className="key">STATUS</span>:{" "}
                  <span
                    className="value"
                    style={{ textTransform: "capitalize" }}
                  >
                    {event.status}
                  </span>
                </li>
                {event.metadata && (
                  <>
                    {event.metadata.registration_required !== undefined && (
                      <li>
                        <span className="key">REGISTRATION</span>:{" "}
                        <span className="value">
                          {event.metadata.registration_required
                            ? "Required"
                            : "Not Required"}
                        </span>
                      </li>
                    )}
                    {event.metadata.max_attendees && (
                      <li>
                        <span className="key">MAX ATTENDEES</span>:{" "}
                        <span className="value">
                          {event.metadata.max_attendees}
                        </span>
                      </li>
                    )}
                    {event.metadata.attendance && (
                      <li>
                        <span className="key">ATTENDANCE</span>:{" "}
                        <span className="value">
                          {event.metadata.attendance}
                        </span>
                      </li>
                    )}
                  </>
                )}
              </ul>

              <div className="ul-footer-socials ul-project-details-infos-shares">
                <a href="#">
                  <i className="flaticon-facebook"></i>
                </a>
                <a href="#">
                  <i className="flaticon-twitter"></i>
                </a>
                <a href="#">
                  <i className="flaticon-linkedin-big-logo"></i>
                </a>
                <a href="#">
                  <i className="flaticon-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SwiperManager init */}
      <SwiperManager configs={swiperConfigs} />
    </main>
  );
}
