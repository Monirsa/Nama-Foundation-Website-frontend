"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";
import "swiper/css";
import SwiperManager from "../../js/SwiperManager";

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_BACK_END || "https://api.namafoundation.org").replace(
    /\/api\/v\d+\/?$/,
    ""
  ); // file URLs use the server root, not /api/v1
const FALLBACK_IMAGE = "/img/event-img.jpg";

const getImageUrl = (path) => {
  if (!path || typeof path !== "string") return "";

  const trimmedPath = path.trim();
  if (!trimmedPath) return "";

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

const formatDate = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatTime = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "";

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
        const eventData = response?.data?.data || response?.data || null;

        if (!eventData) {
          setError("Event not found");
          return;
        }

        const galleryImages = Array.isArray(
          eventData.galleries || eventData.gallery
        )
          ? (eventData.galleries || eventData.gallery).map((image) => ({
              ...image,
              image_url: getImageUrl(
                image?.image_url ||
                  image?.image_path ||
                  image?.imageUrl ||
                  image?.url ||
                  (typeof image === "string" ? image : "")
              ),
            }))
          : [];

        const mappedEvent = {
          id: eventData.id,
          eventName:
            eventData.title ||
            eventData.eventName ||
            eventData.eventTitle ||
            "",
          eventSubTitle:
            eventData.short_description || eventData.miniDescription || "",
          eventType:
            eventData.eventType ||
            eventData.type ||
            eventData.metadata?.event_type ||
            eventData.metadata?.type ||
            "Event",
          eventDate:
            eventData.start_date || eventData.eventDate || eventData.date || "",
          start_date: eventData.start_date || eventData.eventDate || "",
          end_date: eventData.end_date || eventData.endDate || "",
          timeframe: eventData.timeframe || "",
          location: eventData.location || "",
          topics: eventData.topics || "",
          eventDescriptionHTML:
            eventData.description ||
            eventData.eventDescriptionHTML ||
            eventData.eventDetails ||
            "",
          imageUrl: getImageUrl(
            eventData.featured_image_url ||
              eventData.featured_image ||
              eventData.imageUrl ||
              eventData.coverImageUrl ||
              ""
          ),
          gallery: galleryImages,
          status: eventData.status || "",
          metadata: eventData.metadata || {},
        };

        setEvent(mappedEvent);
      } catch (err) {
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

  const hasGallery = event.gallery && event.gallery.length > 0;
  const cleanSubTitle = stripHtml(event.eventSubTitle);

  return (
    <main className="overflow-hidden">
      <section
        className="ul-breadcrumb ul-section-spacing"
        style={{
          background: "blue",
          backgroundImage: "none",
        }}
      >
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

      <div className="ul-container ul-section-spacing">
        {hasGallery && (
          <div className="ul-project-details-img-slider swiper">
            <div className="swiper-wrapper">
              {event.gallery.map((image, index) => (
                <div key={image.id || index} className="swiper-slide">
                  <div>
                    <img
                      src={image.image_url || FALLBACK_IMAGE}
                      alt={image.alt_text || `Event gallery ${index + 1}`}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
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

        {!hasGallery && event.imageUrl && (
          <div className="mb-4">
            <img
              src={event.imageUrl}
              alt={event.eventName}
              className="w-full h-96 object-cover rounded-lg"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>
        )}

        <div className="row gx-5 gy-4 flex-column-reverse flex-lg-row">
          <div className="col-md-8">
            <div className="ul-event-details">
              <h2 className="ul-event-details-title">{event.eventName}</h2>

              {cleanSubTitle && (
                <h3 className="text-lg text-gray-600 mb-4">
                  {cleanSubTitle}
                </h3>
              )}

              {event.eventDescriptionHTML && (
                <div
                  className="mb-4"
                  dangerouslySetInnerHTML={{
                    __html: event.eventDescriptionHTML,
                  }}
                />
              )}

              {event.topics && (
                <div className="mb-4">
                  <h3 className="ul-event-details-inner-title">Topics</h3>
                  <p className="ul-event-details-descr">{event.topics}</p>
                </div>
              )}
            </div>
          </div>

          <div className="col-md-4">
            <div className="ul-project-details-infos">
              <h4 className="ul-project-details-infos-title">
                Event Information
              </h4>

              <ul className="ul-project-details-infos-list">
                <li>
                  <span className="key">TYPE</span>:{" "}
                  <span className="value">{event.eventType}</span>
                </li>

                <li>
                  <span className="key">DATE</span>:{" "}
                  <span className="value">
                    {event.eventDate || event.start_date
                      ? formatDate(event.eventDate || event.start_date)
                      : "TBA"}
                  </span>
                </li>

                {event.start_date && event.end_date ? (
                  <li>
                    <span className="key">TIME</span>:{" "}
                    <span className="value">
                      {formatTime(event.start_date)} -{" "}
                      {formatTime(event.end_date)}
                    </span>
                  </li>
                ) : event.timeframe ? (
                  <li>
                    <span className="key">TIME</span>:{" "}
                    <span className="value">{event.timeframe}</span>
                  </li>
                ) : null}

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
                <a
                  href="https://www.facebook.com/namafoundation.org"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="flaticon-facebook"></i>
                </a>

                <a
                  href="https://www.linkedin.com/company/namafoundation/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="flaticon-linkedin-big-logo"></i>
                </a>

                <a
                  href="https://www.youtube.com/@namafoundation1977"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="flaticon-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SwiperManager configs={swiperConfigs} />
    </main>
  );
}