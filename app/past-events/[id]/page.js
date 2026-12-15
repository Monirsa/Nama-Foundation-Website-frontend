"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import "swiper/css";
import SwiperManager from "../../js/SwiperManager";
import { apiClient } from "@/lib/api-client";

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
        const data = response?.data?.data || response?.data || response;

        if (!data || !data.id) {
          throw new Error("Event not found");
        }

        const galleryImages = Array.isArray(data.galleries)
          ? data.galleries.map((image) => ({
              ...image,
              image_url: getImageUrl(
                image?.image_url ||
                  image?.image_path ||
                  image?.image ||
                  image?.url ||
                  ""
              ),
            }))
          : [];

        const mappedEvent = {
          id: data.id,
          eventName: data.title || "",
          eventTitle: data.short_description || "",
          eventType: data.event_type || "Event",
          eventDate: data.start_date || "",
          start_date: data.start_date || "",
          end_date: data.end_date || "",
          timeframe:
            data.start_date && data.end_date
              ? `${new Date(data.start_date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })} - ${new Date(data.end_date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "",
          location: data.location || "",
          eventDetails: data.eventDetails || "",
          topics: data.topics || "",
          eventDescriptionHTML:
            data.description || data.eventDescriptionHTML || "",
          imageUrl: getImageUrl(
            data.featured_image_url ||
              data.featured_image ||
              data.imageUrl ||
              data.coverImageUrl ||
              ""
          ),
          gallery: galleryImages,
          status: data.status || "",
          creatorUsername: data.creatorUsername || "",
        };

        setEvent(mappedEvent);
      } catch (err) {
        console.error("Error fetching event:", err);
        setError(err?.message || "Failed to load event");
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
  const cleanTitleText = stripHtml(event.eventTitle);

  return (
    <main className="overflow-hidden">
<section
  className="ul-breadcrumb ul-section-spacing"
  style={{ background: "var(--ul-bg-light)" }}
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
              <Link href="/past-events">Past Events</Link>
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
                <div key={index} className="swiper-slide">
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

              {cleanTitleText && (
                <h3 className="text-lg text-gray-600 mb-4">
                  {cleanTitleText}
                </h3>
              )}

              {event.eventDetails && (
                <p className="mb-4">{event.eventDetails}</p>
              )}

              {event.eventDescriptionHTML && (
                <div
                  className="mb-4"
                  dangerouslySetInnerHTML={{
                    __html: event.eventDescriptionHTML,
                  }}
                />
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
                    {event.eventDate
                      ? new Date(event.eventDate).toLocaleDateString()
                      : "—"}
                  </span>
                </li>

                {event.timeframe && (
                  <li>
                    <span className="key">TIME</span>:{" "}
                    <span className="value">{event.timeframe}</span>
                  </li>
                )}

                {event.location && (
                  <li>
                    <span className="key">LOCATION</span>:{" "}
                    <span className="value">{event.location}</span>
                  </li>
                )}

                {event.status && (
                  <li>
                    <span className="key">STATUS</span>:{" "}
                    <span className="value">{event.status}</span>
                  </li>
                )}

                {event.creatorUsername && (
                  <li>
                    <span className="key">CREATOR</span>:{" "}
                    <span className="value">{event.creatorUsername}</span>
                  </li>
                )}

                {event.topics && (
                  <li>
                    <span className="key">TOPICS</span>:{" "}
                    <span className="value">{event.topics}</span>
                  </li>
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